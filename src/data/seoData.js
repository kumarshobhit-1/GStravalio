/**
 * GsTravalio — Centralized SEO Data
 * Cities, vendors, lead keywords, FAQs, and structured data builders.
 */

import { Car, Bike, UserCheck } from 'lucide-react';

/* ─── ALL CITIES ─────────────────────────────────────────────── */
export const allCities = [
    { slug: 'delhi', name: 'Delhi', tagline: 'Explore the Capital with Ease', vendors: 45, vehicles: 320, customers: '12K+' },
    { slug: 'mumbai', name: 'Mumbai', tagline: 'Drive Through the City of Dreams', vendors: 60, vehicles: 450, customers: '18K+' },
    { slug: 'bangalore', name: 'Bangalore', tagline: 'The Silicon Valley Ride Experience', vendors: 55, vehicles: 380, customers: '15K+' },
    { slug: 'hyderabad', name: 'Hyderabad', tagline: 'Ride Through the City of Pearls', vendors: 38, vehicles: 270, customers: '9K+' },
    { slug: 'chennai', name: 'Chennai', tagline: 'Cruise the Gateway to South India', vendors: 35, vehicles: 240, customers: '8K+' },
    { slug: 'lucknow', name: 'Lucknow', tagline: 'Nawabi Style, Modern Rides', vendors: 25, vehicles: 180, customers: '5K+' },
    { slug: 'jaipur', name: 'Jaipur', tagline: 'Royal Rides in the Pink City', vendors: 30, vehicles: 210, customers: '7K+' },
    { slug: 'pune', name: 'Pune', tagline: 'Zippy Rides in the Oxford of the East', vendors: 40, vehicles: 290, customers: '10K+' },
    { slug: 'kolkata', name: 'Kolkata', tagline: 'Discover the City of Joy', vendors: 32, vehicles: 220, customers: '7K+' },
    { slug: 'noida', name: 'Noida', tagline: 'Smart Rides in the Smart City', vendors: 28, vehicles: 195, customers: '6K+' },
    { slug: 'gurgaon', name: 'Gurgaon', tagline: 'Corporate Rides, Premium Experience', vendors: 42, vehicles: 310, customers: '11K+' },
    { slug: 'agra', name: 'Agra', tagline: 'Cruise to the Taj and Beyond', vendors: 18, vehicles: 130, customers: '4K+' },
    { slug: 'kanpur', name: 'Kanpur', tagline: 'Industrial Hub, Easy Rides', vendors: 15, vehicles: 110, customers: '3K+' },
    { slug: 'amritsar', name: 'Amritsar', tagline: 'Golden Temple, Golden Rides', vendors: 20, vehicles: 150, customers: '5K+' },
    { slug: 'chandigarh', name: 'Chandigarh', tagline: 'Cruise the City Beautiful', vendors: 22, vehicles: 165, customers: '5K+' },
    { slug: 'goa', name: 'Goa', tagline: 'Beach Vibes, Open Roads', vendors: 50, vehicles: 350, customers: '14K+' },
];

export const getCityBySlug = (slug) => allCities.find(c => c.slug === slug);
export const getAllCitySlugs = () => allCities.map(c => c.slug);

/* ─── SERVICE TYPES ──────────────────────────────────────────── */
export const serviceTypes = {
    'car-rental': { label: 'Car Rental', type: 'car', icon: Car, desc: 'Self-drive cars from hatchbacks to luxury SUVs.' },
    'bike-rental': { label: 'Bike Rental', type: 'bike', icon: Bike, desc: 'Two-wheeler rentals — scooters, bikes, and superbikes.' },
    'chauffeur-service': { label: 'Chauffeur Service', type: 'chauffeur', icon: UserCheck, desc: 'Professional chauffeur-driven vehicles for every occasion.' },
};

/* ─── VENDOR PROFILES ────────────────────────────────────────── */
export const vendorData = [
    { slug: 'raj-rental-delhi', name: 'Raj Rental', city: 'Delhi', rating: 4.8, vehicles: 25, description: 'Premium self-drive car and bike rental in Delhi NCR with doorstep delivery. Serving customers since 2018.', services: ['Car Rental', 'Bike Rental'] },
    { slug: 'mumbai-wheels', name: 'Mumbai Wheels', city: 'Mumbai', rating: 4.7, vehicles: 40, description: 'Mumbai\'s top-rated rental fleet with luxury sedans, SUVs, and chauffeur services across the city.', services: ['Car Rental', 'Chauffeur Service'] },
    { slug: 'green-ride-bangalore', name: 'Green Ride', city: 'Bangalore', rating: 4.9, vehicles: 30, description: 'Eco-friendly rental options including EVs, bikes, and premium cars in Bangalore.', services: ['Car Rental', 'Bike Rental'] },
    { slug: 'royal-drive-jaipur', name: 'Royal Drive', city: 'Jaipur', rating: 4.8, vehicles: 20, description: 'Explore Rajasthan with our well-maintained fleet of SUVs, sedans, and luxury cars.', services: ['Car Rental', 'Chauffeur Service'] },
    { slug: 'goa-cruisers', name: 'Goa Cruisers', city: 'Goa', rating: 4.6, vehicles: 35, description: 'Beach-ready scooters, bikes, and open-top cars for the ultimate Goa experience.', services: ['Car Rental', 'Bike Rental'] },
    { slug: 'lucknow-cabs', name: 'Lucknow Cabs', city: 'Lucknow', rating: 4.5, vehicles: 18, description: 'Reliable rental services across Lucknow with 24/7 support and competitive pricing.', services: ['Car Rental', 'Chauffeur Service'] },
    { slug: 'pune-auto-hub', name: 'Pune Auto Hub', city: 'Pune', rating: 4.7, vehicles: 28, description: 'Affordable daily and weekly rentals in Pune. Perfect for students and professionals.', services: ['Car Rental', 'Bike Rental'] },
    { slug: 'hyderabad-motors', name: 'Hyderabad Motors', city: 'Hyderabad', rating: 4.6, vehicles: 22, description: 'From Charminar to Hi-Tech City, reliable rentals across Hyderabad.', services: ['Car Rental', 'Chauffeur Service'] },
    { slug: 'chennai-rides', name: 'Chennai Rides', city: 'Chennai', rating: 4.5, vehicles: 20, description: 'Comfortable self-drive cars and bikes for exploring Chennai and surrounding areas.', services: ['Car Rental', 'Bike Rental'] },
    { slug: 'kolkata-wheels', name: 'Kolkata Wheels', city: 'Kolkata', rating: 4.4, vehicles: 15, description: 'Navigate Kolkata\'s vibrant streets with our well-maintained rental fleet.', services: ['Car Rental', 'Bike Rental'] },
];

export const getVendorBySlug = (slug) => vendorData.find(v => v.slug === slug);

/* ─── LEAD KEYWORDS ──────────────────────────────────────────── */
export const leadKeywords = [
    { slug: 'cheap-car-rental-delhi', title: 'Cheap Car Rental in Delhi', city: 'Delhi', service: 'car', description: 'Find the most affordable car rental options in Delhi. Verified vendors, transparent pricing, no hidden charges.' },
    { slug: 'self-drive-car-delhi', title: 'Self-Drive Car Rental in Delhi', city: 'Delhi', service: 'car', description: 'Rent self-drive cars in Delhi NCR. Hatchbacks, sedans, SUVs — pick up and drive anywhere.' },
    { slug: 'bike-rental-goa', title: 'Bike Rental in Goa', city: 'Goa', service: 'bike', description: 'Explore Goa on two wheels. Rent scooters, bikes, and superbikes at the best daily rates.' },
    { slug: 'driver-service-delhi', title: 'Driver Service in Delhi', city: 'Delhi', service: 'chauffeur', description: 'Professional driver services in Delhi for corporate events, weddings, airport transfers, and daily travel.' },
    { slug: 'car-on-rent-lucknow', title: 'Car on Rent in Lucknow', city: 'Lucknow', service: 'car', description: 'Rent cars in Lucknow at the best prices. Self-drive and chauffeur options from verified local vendors.' },
    { slug: 'cheap-bike-rental-bangalore', title: 'Cheap Bike Rental in Bangalore', city: 'Bangalore', service: 'bike', description: 'Affordable bike and scooty rentals in Bangalore. Daily, weekly, and monthly plans available.' },
    { slug: 'luxury-car-rental-mumbai', title: 'Luxury Car Rental in Mumbai', city: 'Mumbai', service: 'car', description: 'Rent luxury cars in Mumbai — Mercedes, BMW, Audi. Perfect for weddings, events, and business travel.' },
    { slug: 'self-drive-car-jaipur', title: 'Self-Drive Car in Jaipur', city: 'Jaipur', service: 'car', description: 'Explore the Pink City at your own pace. Self-drive cars from trusted vendors in Jaipur.' },
    { slug: 'scooty-on-rent-pune', title: 'Scooty on Rent in Pune', city: 'Pune', service: 'bike', description: 'Rent a scooty in Pune for daily commutes or weekend getaways. Affordable rates, doorstep delivery.' },
    { slug: 'chauffeur-service-hyderabad', title: 'Chauffeur Service in Hyderabad', city: 'Hyderabad', service: 'chauffeur', description: 'Professional chauffeur-driven cars in Hyderabad. Corporate travel, airport pickups, and outstation trips.' },
    { slug: 'bike-rental-manali', title: 'Bike Rental in Manali', city: 'Manali', service: 'bike', description: 'Rent Royal Enfield and adventure bikes in Manali for Ladakh trips and mountain rides.' },
    { slug: 'car-rental-chandigarh', title: 'Car Rental in Chandigarh', city: 'Chandigarh', service: 'car', description: 'Self-drive cars and chauffeur services in the City Beautiful. Travel across Punjab and Himachal easily.' },
    { slug: 'wedding-car-rental-delhi', title: 'Wedding Car Rental in Delhi', city: 'Delhi', service: 'chauffeur', description: 'Luxury decorated cars for your wedding in Delhi NCR. Mercedes, BMW, Audi with professional chauffeurs.' },
    { slug: 'monthly-car-rental-bangalore', title: 'Monthly Car Rental in Bangalore', city: 'Bangalore', service: 'car', description: 'Long-term car rental plans in Bangalore. Save up to 40% with monthly subscriptions from verified vendors.' },
    { slug: 'airport-transfer-mumbai', title: 'Airport Transfer in Mumbai', city: 'Mumbai', service: 'chauffeur', description: 'Hassle-free airport pickup and drop in Mumbai. Professional drivers, fixed pricing, no surge.' },
];

export const getLeadBySlug = (slug) => leadKeywords.find(l => l.slug === slug);

/* ─── FAQ DATA ───────────────────────────────────────────────── */
export const cityFAQs = (cityName) => [
    { question: `Is car rental available in ${cityName}?`, answer: `Yes, GsTravalio offers self-drive cars, bikes, and chauffeur services in ${cityName} from verified local vendors.` },
    { question: `What documents do I need to rent a car in ${cityName}?`, answer: `You need a valid driving license, Aadhaar card or passport, and a credit/debit card for the security deposit.` },
    { question: `What is the minimum rental period in ${cityName}?`, answer: `Most vendors in ${cityName} offer a minimum 24-hour rental. Some offer half-day (12-hour) options too.` },
    { question: `Can I get doorstep delivery in ${cityName}?`, answer: `Yes, many GsTravalio vendors in ${cityName} offer free doorstep delivery and pickup within city limits.` },
    { question: `Is there 24/7 support available?`, answer: `Absolutely. GsTravalio provides round-the-clock customer support for all bookings across India.` },
];

export const vehicleFAQs = (vehicleName, cityName) => [
    { question: `How much does it cost to rent a ${vehicleName} in ${cityName}?`, answer: `Rental prices for ${vehicleName} in ${cityName} vary by vendor and season. Check GsTravalio for live pricing from verified vendors.` },
    { question: `Is insurance included with ${vehicleName} rental?`, answer: `Yes, all vehicles on GsTravalio including ${vehicleName} come with mandatory third-party insurance. Comprehensive coverage is also available.` },
    { question: `Can I take a rented ${vehicleName} on an outstation trip?`, answer: `Most vendors allow outstation travel. Please check the rental terms during booking or confirm with the vendor.` },
];

export const leadFAQs = (title) => [
    { question: `How do I book through GsTravalio?`, answer: `Simply fill the booking form with your details and we'll connect you with the best verified vendors. You'll receive quotes within minutes.` },
    { question: `Is there a security deposit required?`, answer: `Yes, most vendors require a refundable security deposit of ₹2,000–₹10,000 depending on the vehicle type. This is fully refundable upon safe return.` },
    { question: `Can I cancel or modify my booking?`, answer: `Yes, free cancellation is available up to 24 hours before pickup. Modification requests can be made through our support team.` },
    { question: `Are there any hidden charges?`, answer: `No. GsTravalio ensures complete pricing transparency. All charges including km limits, fuel policy, and extras are shown upfront.` },
];

/* ─── STRUCTURED DATA BUILDERS ───────────────────────────────── */
const SITE_URL = 'https://gstravalio.com';

export const buildCarRentalSchema = (cityName, areaName = '') => ({
    '@context': 'https://schema.org',
    '@type': 'CarRental',
    name: `GsTravalio ${cityName} — Car & Bike Rental${areaName ? ` near ${areaName}` : ''}`,
    description: `Rent cars, bikes, and chauffeur services in ${areaName ? `${areaName}, ${cityName}` : cityName} from verified vendors on GsTravalio.`,
    url: SITE_URL,
    address: { '@type': 'PostalAddress', addressLocality: cityName, addressCountry: 'IN' },
    areaServed: areaName ? [{ '@type': 'Place', name: areaName }, { '@type': 'Place', name: cityName }] : [{ '@type': 'Place', name: cityName }],
    priceRange: '₹400 - ₹10,000/day',
    openingHours: 'Mo-Su 00:00-23:59',
    telephone: '+91-9161619059',
});

export const buildLocalBusinessSchema = (cityName, areaName = '') => ({
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `GsTravalio ${cityName}`,
    description: `India's smart car & bike rental marketplace in ${areaName ? `${areaName}, ${cityName}` : cityName}. Verified vendors, best prices.`,
    url: SITE_URL,
    address: { '@type': 'PostalAddress', addressLocality: cityName, addressCountry: 'IN' },
    areaServed: areaName ? [{ '@type': 'Place', name: areaName }, { '@type': 'Place', name: cityName }] : [{ '@type': 'Place', name: cityName }],
    priceRange: '₹₹',
    telephone: '+91-9161619059',
    image: `${SITE_URL}/og-image.png`,
});

export const buildProductSchema = (vehicle, cityName) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${vehicle.name} for Rent in ${cityName}`,
    description: `Rent ${vehicle.name} in ${cityName} from ₹${vehicle.price}/day. ${vehicle.fuel}, ${vehicle.transmission}, ${vehicle.seats} seats.`,
    image: vehicle.image,
    brand: { '@type': 'Brand', name: vehicle.name.split(' ')[0] },
    offers: {
        '@type': 'Offer',
        price: vehicle.price,
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: `${SITE_URL}/vehicle/${vehicle.name.toLowerCase().replace(/\s+/g, '-')}-${cityName.toLowerCase()}`,
    },
    aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: vehicle.rating,
        reviewCount: vehicle.reviews || 50,
    },
});

export const buildTravelAgencySchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: 'GsTravalio',
    description: "India's smart car & bike rental marketplace. Verified vendors, best prices, 50+ cities.",
    url: SITE_URL,
    telephone: '+91-9161619059',
    priceRange: '₹₹',
    image: `${SITE_URL}/og-image.png`,
    sameAs: ['https://www.instagram.com/gstravalio', 'https://www.facebook.com/gstravalio'],
});

export const buildFAQSchema = (faqs) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
});
