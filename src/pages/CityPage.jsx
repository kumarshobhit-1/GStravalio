import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Car, Bike, UserCheck, Star, MapPin, ArrowRight, ChevronDown } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';
import { allCities, buildCarRentalSchema, buildLocalBusinessSchema, buildFAQSchema } from '../data/seoData';
import { generateCityContent, generateCityFAQs } from '../utils/seoContentGenerator';
import { vehicleService } from '../services/vehicleService';
import './CityPage.css';

/* ─── City-specific data (services + popularVehicles) ────────── */
const cityDetails = {
    delhi: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: 'Hatchbacks to SUVs for exploring Delhi NCR hassle-free.', startingPrice: '₹1,200/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: 'Beat the traffic with convenient two-wheeler rentals.', startingPrice: '₹400/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Professional drivers for corporate and event needs.', startingPrice: '₹3,500/day' },
        ],
        popularVehicles: [
            { id: 1, name: 'Hyundai Creta', price: '₹2,500', rating: 4.8, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80' },
            { id: 9, name: 'Mercedes E-Class', price: '₹8,000', rating: 5.0, image: 'https://images.unsplash.com/photo-1449960238630-7e700e8a4b6d?auto=format&fit=crop&w=800&q=80' },
            { id: 8, name: 'Kia Seltos', price: '₹2,800', rating: 4.7, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    mumbai: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: "Navigate Mumbai's streets in a comfortable self-drive car.", startingPrice: '₹1,400/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: 'Quick commutes and weekend rides on well-maintained bikes.', startingPrice: '₹350/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Luxury chauffeur services for corporate Mumbai.', startingPrice: '₹4,000/day' },
        ],
        popularVehicles: [
            { id: 2, name: 'Maruti Swift', price: '₹1,200', rating: 4.5, image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?auto=format&fit=crop&w=800&q=80' },
            { id: 4, name: 'Toyota Innova', price: '₹3,500', rating: 4.7, image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80' },
            { id: 5, name: 'Honda Activa', price: '₹400', rating: 4.4, image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    bangalore: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: "Explore Bangalore's tech parks and scenic spots at your pace.", startingPrice: '₹1,300/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: "Perfect for Bangalore's pleasant weather and short commutes.", startingPrice: '₹350/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Premium chauffeur for corporate events and airport transfers.', startingPrice: '₹3,800/day' },
        ],
        popularVehicles: [
            { id: 3, name: 'Royal Enfield Classic', price: '₹800', rating: 4.9, image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80' },
            { id: 1, name: 'Hyundai Creta', price: '₹2,500', rating: 4.8, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80' },
            { id: 7, name: 'KTM Duke 200', price: '₹1,000', rating: 4.6, image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    hyderabad: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: "Discover Hyderabad's heritage and modern hub comfortably.", startingPrice: '₹1,100/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: 'Two-wheeler rentals for daily commutes and city exploration.', startingPrice: '₹300/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Professional drivers for corporate and outstation travel.', startingPrice: '₹3,200/day' },
        ],
        popularVehicles: [
            { id: 4, name: 'Toyota Innova', price: '₹3,500', rating: 4.7, image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80' },
            { id: 5, name: 'Honda Activa', price: '₹400', rating: 4.4, image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=800&q=80' },
            { id: 8, name: 'Kia Seltos', price: '₹2,800', rating: 4.7, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    chennai: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: "Enjoy Chennai's coastal roads with our premium cars.", startingPrice: '₹1,100/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: "Best way to explore Chennai's hidden gems.", startingPrice: '₹350/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Chauffeur-driven comfort for all your Chennai travels.', startingPrice: '₹3,000/day' },
        ],
        popularVehicles: [
            { id: 7, name: 'KTM Duke 200', price: '₹1,000', rating: 4.6, image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80' },
            { id: 2, name: 'Maruti Swift', price: '₹1,200', rating: 4.5, image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?auto=format&fit=crop&w=800&q=80' },
            { id: 6, name: 'Mahindra Thar', price: '₹4,000', rating: 4.9, image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    lucknow: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: 'Explore the City of Nawabs at your own pace.', startingPrice: '₹1,000/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: 'Affordable scooty and bike rentals across Lucknow.', startingPrice: '₹250/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Professional chauffeur services for events and travel.', startingPrice: '₹2,800/day' },
        ],
        popularVehicles: [
            { id: 8, name: 'Kia Seltos', price: '₹2,800', rating: 4.7, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80' },
            { id: 5, name: 'Honda Activa', price: '₹400', rating: 4.4, image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=800&q=80' },
            { id: 1, name: 'Hyundai Creta', price: '₹2,500', rating: 4.8, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    jaipur: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: "Drive through Jaipur's royal roads in a premium car.", startingPrice: '₹1,200/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: "Explore Jaipur's bazaars and forts on two wheels.", startingPrice: '₹300/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Luxury chauffeur for weddings and heritage tours.', startingPrice: '₹3,500/day' },
        ],
        popularVehicles: [
            { id: 6, name: 'Mahindra Thar', price: '₹4,000', rating: 4.9, image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80' },
            { id: 3, name: 'Royal Enfield Classic', price: '₹800', rating: 4.9, image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80' },
            { id: 9, name: 'Mercedes E-Class', price: '₹8,000', rating: 5.0, image: 'https://images.unsplash.com/photo-1449960238630-7e700e8a4b6d?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    pune: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: 'Explore Pune and nearby hill stations with our fleet.', startingPrice: '₹1,100/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: 'Most popular option in Pune for daily commutes.', startingPrice: '₹300/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Outstation and corporate chauffeur services in Pune.', startingPrice: '₹3,000/day' },
        ],
        popularVehicles: [
            { id: 5, name: 'Honda Activa', price: '₹400', rating: 4.4, image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=800&q=80' },
            { id: 2, name: 'Maruti Swift', price: '₹1,200', rating: 4.5, image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?auto=format&fit=crop&w=800&q=80' },
            { id: 4, name: 'Toyota Innova', price: '₹3,500', rating: 4.7, image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    /* ── New cities ───────────────────────────────────────────── */
    kolkata: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: 'Navigate the City of Joy with comfortable self-drive cars.', startingPrice: '₹1,000/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: 'Explore Kolkata lanes and ghats on two wheels.', startingPrice: '₹300/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Reliable chauffeur services for corporate and leisure.', startingPrice: '₹2,800/day' },
        ],
        popularVehicles: [
            { id: 2, name: 'Maruti Swift', price: '₹1,200', rating: 4.5, image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?auto=format&fit=crop&w=800&q=80' },
            { id: 4, name: 'Toyota Innova', price: '₹3,500', rating: 4.7, image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80' },
            { id: 5, name: 'Honda Activa', price: '₹400', rating: 4.4, image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    noida: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: 'Premium self-drive cars for Noida and Greater Noida.', startingPrice: '₹1,200/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: 'Fast two-wheeler rentals for Noida commuters.', startingPrice: '₹350/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Corporate chauffeur for tech park and office commutes.', startingPrice: '₹3,200/day' },
        ],
        popularVehicles: [
            { id: 1, name: 'Hyundai Creta', price: '₹2,500', rating: 4.8, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80' },
            { id: 8, name: 'Kia Seltos', price: '₹2,800', rating: 4.7, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80' },
            { id: 9, name: 'Mercedes E-Class', price: '₹8,000', rating: 5.0, image: 'https://images.unsplash.com/photo-1449960238630-7e700e8a4b6d?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    gurgaon: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: 'Premium cars for Gurgaon professionals and families.', startingPrice: '₹1,300/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: 'Convenient two-wheeler rentals across Gurgaon.', startingPrice: '₹400/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Executive chauffeur services for Cyber City and beyond.', startingPrice: '₹3,500/day' },
        ],
        popularVehicles: [
            { id: 9, name: 'Mercedes E-Class', price: '₹8,000', rating: 5.0, image: 'https://images.unsplash.com/photo-1449960238630-7e700e8a4b6d?auto=format&fit=crop&w=800&q=80' },
            { id: 1, name: 'Hyundai Creta', price: '₹2,500', rating: 4.8, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80' },
            { id: 4, name: 'Toyota Innova', price: '₹3,500', rating: 4.7, image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    agra: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: 'Visit the Taj Mahal and explore Agra at your own pace.', startingPrice: '₹1,000/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: 'Ride through Agra\'s historic streets on a rental bike.', startingPrice: '₹250/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Guided tours and chauffeur rides across Agra.', startingPrice: '₹2,500/day' },
        ],
        popularVehicles: [
            { id: 2, name: 'Maruti Swift', price: '₹1,200', rating: 4.5, image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?auto=format&fit=crop&w=800&q=80' },
            { id: 6, name: 'Mahindra Thar', price: '₹4,000', rating: 4.9, image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80' },
            { id: 5, name: 'Honda Activa', price: '₹400', rating: 4.4, image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    kanpur: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: 'Reliable self-drive cars for the industrial hub.', startingPrice: '₹900/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: 'Affordable bike and scooty rentals across Kanpur.', startingPrice: '₹200/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Professional drivers for business and personal travel.', startingPrice: '₹2,500/day' },
        ],
        popularVehicles: [
            { id: 8, name: 'Kia Seltos', price: '₹2,800', rating: 4.7, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80' },
            { id: 2, name: 'Maruti Swift', price: '₹1,200', rating: 4.5, image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afa?auto=format&fit=crop&w=800&q=80' },
            { id: 5, name: 'Honda Activa', price: '₹400', rating: 4.4, image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    amritsar: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: 'Drive to the Golden Temple and explore Punjab freely.', startingPrice: '₹1,000/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: 'Two-wheeler rentals for Amritsar city exploration.', startingPrice: '₹300/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Chauffeur services for Wagah Border visits and more.', startingPrice: '₹2,800/day' },
        ],
        popularVehicles: [
            { id: 4, name: 'Toyota Innova', price: '₹3,500', rating: 4.7, image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80' },
            { id: 1, name: 'Hyundai Creta', price: '₹2,500', rating: 4.8, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80' },
            { id: 3, name: 'Royal Enfield Classic', price: '₹800', rating: 4.9, image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    chandigarh: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: 'Cruise through the planned city with a premium rental.', startingPrice: '₹1,100/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: 'Perfect for exploring Chandigarh\'s wide boulevards.', startingPrice: '₹300/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Professional chauffeur for Shimla trips and city travel.', startingPrice: '₹3,000/day' },
        ],
        popularVehicles: [
            { id: 1, name: 'Hyundai Creta', price: '₹2,500', rating: 4.8, image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80' },
            { id: 6, name: 'Mahindra Thar', price: '₹4,000', rating: 4.9, image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80' },
            { id: 3, name: 'Royal Enfield Classic', price: '₹800', rating: 4.9, image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80' },
        ],
    },
    goa: {
        services: [
            { icon: Car, title: 'Self-Drive Cars', desc: 'Open-road freedom through Goa\'s scenic coastal routes.', startingPrice: '₹1,200/day' },
            { icon: Bike, title: 'Bike & Scooty', desc: 'The most popular way to explore Goa — on two wheels.', startingPrice: '₹300/day' },
            { icon: UserCheck, title: 'Chauffeur Services', desc: 'Chauffeur services for weddings, events, and tours.', startingPrice: '₹3,000/day' },
        ],
        popularVehicles: [
            { id: 3, name: 'Royal Enfield Classic', price: '₹800', rating: 4.9, image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80' },
            { id: 5, name: 'Honda Activa', price: '₹400', rating: 4.4, image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=800&q=80' },
            { id: 6, name: 'Mahindra Thar', price: '₹4,000', rating: 4.9, image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80' },
        ],
    },
};

/* ─── Default services (fallback for unknown cities) ─────────── */
const defaultServices = cityDetails.delhi.services;

const CityPage = () => {
    const { citySlug } = useParams();
    const [openFAQ, setOpenFAQ] = useState(null);
    const [cityVehicles, setCityVehicles] = useState([]);
    const [loadingVehicles, setLoadingVehicles] = useState(true);

    /* Resolve city info from seoData + details */
    const formatCityName = (slug) => slug.charAt(0).toUpperCase() + slug.slice(1).toLowerCase();
    const cityMeta = allCities.find(c => c.slug === citySlug);
    const details = cityDetails[citySlug];

    useEffect(() => {
        let isMounted = true;
        const targetCityName = cityMeta?.name || formatCityName(citySlug || '');

        setLoadingVehicles(true);
        vehicleService.getAll()
            .then((rows) => {
                if (!isMounted) return;
                const normalizedCity = String(targetCityName).trim().toLowerCase();
                const filtered = rows.filter((row) => {
                    const rowCity = String(row.city || '').trim().toLowerCase();
                    const rowStatus = String(row.status || 'active').toLowerCase();
                    return rowCity === normalizedCity && rowStatus === 'active';
                });
                setCityVehicles(filtered);
            })
            .catch(() => {
                if (isMounted) setCityVehicles([]);
            })
            .finally(() => {
                if (isMounted) setLoadingVehicles(false);
            });

        return () => {
            isMounted = false;
        };
    }, [citySlug, cityMeta?.name]);

    const city = {
        name: cityMeta?.name || formatCityName(citySlug),
        tagline: cityMeta?.tagline || `Explore ${formatCityName(citySlug)} with Ease`,
        description: `Rent cars, bikes, and chauffeur services in ${cityMeta?.name || formatCityName(citySlug)}. From business travel to weekend getaways, find the perfect ride.`,
        vendors: cityMeta?.vendors || 20,
        vehicles: cityVehicles.length || cityMeta?.vehicles || 150,
        customers: cityMeta?.customers || '4K+',
        services: details?.services || defaultServices,
        popularVehicles: cityVehicles.slice(0, 6),
    };

    const seoContent = generateCityContent(city.name);
    const faqs = generateCityFAQs(city.name);
    const jsonLd = [
        buildCarRentalSchema(city.name),
        buildLocalBusinessSchema(city.name),
        buildFAQSchema(faqs),
    ];

    return (
        <div className="city-page">
            <SEO
                title={`Car & Bike Rental in ${city.name} — GsTravalio`}
                description={city.description}
                keywords={`rent car ${city.name}, bike rental ${city.name}, self-drive ${city.name}, chauffeur ${city.name}, GsTravalio ${city.name}`}
                canonicalUrl={`/city/${citySlug}`}
                jsonLd={jsonLd}
            />
            <Navbar />

            {/* Hero */}
            <section className="city-hero">
                <div className="container city-hero-content">
                    <span className="city-label">📍 {city.name}</span>
                    <h1>{city.tagline.split(' ').slice(0, -2).join(' ')} <span className="text-saffron">{city.tagline.split(' ').slice(-2).join(' ')}</span></h1>
                    <p>{city.description}</p>
                    <div className="city-stats">
                        <div className="city-stat">
                            <div className="stat-value">{city.vendors}+</div>
                            <div className="stat-label">Verified Vendors</div>
                        </div>
                        <div className="city-stat">
                            <div className="stat-value">{city.vehicles}+</div>
                            <div className="stat-label">Vehicles Available</div>
                        </div>
                        <div className="city-stat">
                            <div className="stat-value">{city.customers}</div>
                            <div className="stat-label">Happy Customers</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="city-services">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Services in <span className="text-saffron">{city.name}</span></h2>
                        <p>Choose from a wide range of verified rental options.</p>
                    </div>
                    <div className="city-services-grid">
                        {city.services.map((service, i) => (
                            <div key={i} className="city-service-card">
                                <div className="service-icon"><service.icon size={28} /></div>
                                <h3>{service.title}</h3>
                                <p>{service.desc}</p>
                                <span className="price-tag">From {service.startingPrice}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Popular Vehicles */}
            <section className="city-popular">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Popular in <span className="text-saffron">{city.name}</span></h2>
                        <p>Most booked vehicles by travellers in this city.</p>
                    </div>
                    <div className="city-popular-grid">
                        {loadingVehicles && (
                            <p style={{ color: '#64748b', textAlign: 'center', gridColumn: '1 / -1' }}>Loading vehicles...</p>
                        )}
                        {!loadingVehicles && city.popularVehicles.length === 0 && (
                            <p style={{ color: '#64748b', textAlign: 'center', gridColumn: '1 / -1' }}>
                                No active vehicles available in {city.name} right now.
                            </p>
                        )}
                        {!loadingVehicles && city.popularVehicles.map((v) => (
                            <Link to={`/fleet/${v.id}`} key={v.id} className="city-vehicle-card">
                                <div className="card-image">
                                    <img
                                        src={v.image || "/images/car-default.jpg"}
                                        alt={v.name}
                                        onError={(e) => {
                                            e.target.src = "/images/car-default.jpg";
                                            e.target.onerror = null;
                                        }}
                                    />
                                </div>
                                <div className="card-body">
                                    <h4>{v.name}</h4>
                                    <div className="card-meta">
                                        <span className="card-price">₹{Number(v.price || 0).toLocaleString()}/day</span>
                                        <span className="card-rating"><Star size={14} /> {Number(v.rating || 4.5).toFixed(1)}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Auto SEO Content */}
            <section className="city-seo-content">
                <div className="container">
                    <div className="seo-text-block">
                        <p>{seoContent.intro}</p>

                        <h2>Car Rental in <span className="text-saffron">{city.name}</span></h2>
                        <p>{seoContent.carRental}</p>

                        <h2>Bike Rental in <span className="text-saffron">{city.name}</span></h2>
                        <p>{seoContent.bikeRental}</p>

                        <h2>Chauffeur Service in <span className="text-saffron">{city.name}</span></h2>
                        <p>{seoContent.chauffeurService}</p>

                        <p>{seoContent.closing}</p>

                        <div className="natural-seo-keywords">
                            <h4>Popular searches</h4>
                            <p>
                                Popular rental searches in {city.name} include rent car {city.name}, bike rental {city.name}, self-drive {city.name}, chauffeur {city.name}, and GS Travalio {city.name} services.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section style={{ padding: '3rem 0', background: '#f8fafc', borderBottom: '1px solid #e2e8f0', marginTop: '2rem' }}>
                <div className="container">
                    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                        <h2 style={{ fontSize: '1.5rem', color: 'var(--color-charcoal)', marginBottom: '1rem' }}>Best Rental Services in {city.name}</h2>
                        <p style={{ color: 'var(--color-gray-500)', fontSize: '1rem', lineHeight: '1.6' }}>
                            We are dedicated to providing the highest quality vehicles and professional chauffeurs through our 100% verified vendor network in {city.name}. Enjoy secure bookings with zero hidden fees.
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="city-faq">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Frequently Asked <span className="text-saffron">Questions</span></h2>
                        <p>Everything you need to know about renting in {city.name}.</p>
                    </div>
                    <div className="faq-list">
                        {faqs.map((faq, i) => (
                            <div key={i} className={`faq-item ${openFAQ === i ? 'open' : ''}`} onClick={() => setOpenFAQ(openFAQ === i ? null : i)}>
                                <div className="faq-question">
                                    <h3>{faq.question}</h3>
                                    <ChevronDown size={20} className={`faq-chevron ${openFAQ === i ? 'rotated' : ''}`} />
                                </div>
                                {openFAQ === i && <div className="faq-answer"><p>{faq.answer}</p></div>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="city-cta">
                <div className="container">
                    <h2>Ready to Ride in <span className="text-saffron">{city.name}</span>?</h2>
                    <p>Browse our full fleet or register as a vendor to list your vehicles in {city.name}.</p>
                    <div className="city-cta-actions">
                        <Link to="/car-rental"><Button variant="saffron" size="lg">Browse Cars <ArrowRight size={18} /></Button></Link>
                        <Link to="/become-vendor"><Button variant="secondary" size="lg">Become a Vendor</Button></Link>
                    </div>
                </div>
            </section>

            {/* All Cities */}
            <section className="all-cities">
                <div className="container">
                    <div className="city-section-header">
                        <h2>Explore Other <span className="text-saffron">Cities</span></h2>
                    </div>
                    <div className="cities-grid">
                        {allCities.filter(c => c.slug !== citySlug).map(c => (
                            <Link key={c.slug} to={`/city/${c.slug}`} className="city-link-card">
                                <MapPin size={16} /> {c.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default CityPage;
