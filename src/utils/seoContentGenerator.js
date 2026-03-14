/**
 * GsTravalio — Auto SEO Content Generator
 * Generates unique, keyword-rich content for all dynamic pages.
 * Uses template variations to avoid duplicate text across pages.
 */

/* ─── UTILITY: Pick variation based on name hash ──────────── */
const hashIndex = (str, len) => {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
    return Math.abs(h) % len;
};

/* ─── CITY SEO CONTENT ───────────────────────────────────── */
export function generateCityContent(cityName) {
    const cn = cityName;
    const v = hashIndex(cn, 3);

    const intros = [
        `GsTravalio is your trusted destination for car rental, bike rental, and chauffeur services in ${cn}. Whether you are planning a weekend getaway, a business trip, or daily commutes, we connect you with verified local vendors who offer the best vehicles at transparent prices. With a fleet of well-maintained cars, bikes, and scooters available across ${cn}, getting around has never been easier.`,
        `Looking for reliable vehicle rental in ${cn}? GsTravalio brings you the widest selection of self-drive cars, two-wheelers, and professional chauffeur services from background-verified vendors. Thousands of happy customers in ${cn} trust us for their travel needs — from airport pickups to outstation road trips and everything in between.`,
        `${cn} deserves a rental service that matches its energy. GsTravalio offers premium self-drive cars, affordable bike rentals, and executive chauffeur services across ${cn}. Every vendor on our platform is verified, every vehicle is inspected, and our pricing is 100% transparent — no hidden charges, no surprises.`,
    ];

    const carSection = [
        `Self-drive car rental in ${cn} starts from just ₹1,200 per day on GsTravalio. Choose from hatchbacks like Maruti Swift for city drives, sedans like Hyundai Verna for comfort, or SUVs like Creta and Innova for family trips and outstation travel. All cars come with comprehensive insurance, and many vendors offer free doorstep delivery within ${cn} city limits.`,
        `Need a car in ${cn}? Browse our curated fleet of self-drive vehicles — from budget-friendly hatchbacks to premium SUVs. GsTravalio's ${cn} vendors provide well-maintained cars with flexible km limits, transparent fuel policies, and 24/7 roadside assistance. Whether it's a day trip or a week-long rental, we have the perfect car for you.`,
        `Car rental in ${cn} is simple with GsTravalio. Pick the vehicle that suits your needs, book online in minutes, and get it delivered to your doorstep. Our ${cn} fleet includes popular models like Hyundai Creta, Kia Seltos, Toyota Innova, Maruti Swift, and luxury options like Mercedes E-Class for special occasions.`,
    ];

    const bikeSection = [
        `Two-wheeler rental is the smartest way to navigate ${cn}. GsTravalio offers scooter rentals starting ₹250/day and bikes from ₹400/day. Popular choices in ${cn} include Honda Activa for easy commutes, Royal Enfield Classic for road trips, and KTM Duke for thrill-seekers. All bikes come with helmets and insurance included.`,
        `Bike rental in ${cn} gives you the freedom to explore without the hassle of traffic and parking. From daily scooter rentals for office commutes to weekly bike hires for touring, GsTravalio connects you with trusted two-wheeler vendors across ${cn}. Doorstep delivery available at most locations.`,
        `Explore ${cn} on two wheels with GsTravalio's bike rental service. Whether you prefer a comfortable scooter for short trips or a powerful motorcycle for highway rides, our ${cn} vendors have you covered. Affordable daily, weekly, and monthly plans available with zero security deposit at select vendors.`,
    ];

    const chauffeurSection = [
        `Professional chauffeur services in ${cn} are perfect for corporate meetings, airport transfers, weddings, and city tours. GsTravalio's chauffeur-driven vehicles include luxury sedans, premium SUVs, and spacious MPVs — all operated by experienced, verified drivers who know ${cn} inside out.`,
        `Skip the stress of driving in ${cn} — book a chauffeur service through GsTravalio. Our professional drivers are background-verified, well-groomed, and punctual. Available for hourly, half-day, full-day, and outstation bookings. Corporate packages with monthly billing also available for businesses in ${cn}.`,
        `Need a driver in ${cn}? GsTravalio provides premium chauffeur services with luxury vehicles for weddings, corporate events, and daily travel. Fixed pricing, no surge charges, and real-time tracking. Our ${cn} chauffeurs are multi-lingual, experienced, and customer-rated for quality.`,
    ];

    const closing = [
        `With ${cn}'s growing demand for flexible transportation, GsTravalio stands out with its commitment to quality, safety, and customer satisfaction. Start your journey today — browse vehicles, compare prices, and book in minutes.`,
        `Join thousands of satisfied customers who choose GsTravalio for their rental needs in ${cn}. Transparent pricing, verified vendors, and round-the-clock support make us the preferred choice across the city.`,
        `GsTravalio is rapidly becoming ${cn}'s go-to platform for vehicle rentals. Our combination of verified vendors, competitive pricing, and exceptional customer service ensures every ride is a great experience.`,
    ];

    return {
        intro: intros[v],
        carRental: carSection[(v + 1) % 3],
        bikeRental: bikeSection[(v + 2) % 3],
        chauffeurService: chauffeurSection[v],
        closing: closing[(v + 1) % 3],
    };
}

/* ─── LOCATION SEO CONTENT ───────────────────────────────── */
export function generateLocationContent(cityName, serviceType, areaName = '') {
    const cn = areaName ? `${areaName}, ${cityName}` : cityName;
    const v = hashIndex(cn + serviceType, 3);

    const serviceMap = {
        car: {
            label: 'car rental',
            contents: [
                [
                    `Looking for affordable car rental in ${cn}? GsTravalio connects you with verified local vendors offering a wide range of self-drive cars — from compact hatchbacks to spacious SUVs. Whether you need a car for a day trip, a weekend getaway, or a month-long rental, our ${cn} fleet has the perfect option at the best price.`,
                    `Self-drive car rental in ${cn} gives you complete freedom to explore at your own pace. No dependency on cabs, no surge pricing, and no waiting. Just pick your car, drive, and return. All vehicles on GsTravalio are maintained to the highest standards with valid insurance and clean interiors.`,
                    `Why choose GsTravalio for car rental in ${cn}? Because we offer verified vendors only, transparent pricing with no hidden fees, flexible km limits, free doorstep delivery at most locations, and 24/7 customer support. Compare multiple vendors in ${cn} and choose the best deal for your trip.`,
                ],
                [
                    `Searching for the best car rental deals in ${cn}? GsTravalio is your one-stop platform for self-drive vehicles from trusted local vendors. Our ${cn} fleet includes popular models like Hyundai Creta, Maruti Swift, Kia Seltos, Toyota Innova, and premium options for special occasions.`,
                    `Renting a car in ${cn} has never been simpler. Browse vehicles, compare prices from multiple vendors, and book online in under 2 minutes. GsTravalio ensures every car in ${cn} is well-maintained, fully insured, and delivered with a full tank of fuel.`,
                    `First time renting in ${cn}? All you need is a valid driving license and an ID proof. GsTravalio handles the rest — digital verification, online booking, and doorstep delivery. Start your ${cn} adventure with confidence knowing our 24/7 support team is always just a call away.`,
                ],
                [
                    `${cn} car rental made easy with GsTravalio. Whether you're visiting for business, tourism, or relocating, our curated fleet of self-drive vehicles offers the flexibility and comfort you need. Budget cars from ₹1,200/day, premium SUVs from ₹2,500/day, and luxury vehicles for executives.`,
                    `Our ${cn} car rental service stands out for three reasons: quality vehicles from verified vendors, unbeatable pricing with full transparency, and hassle-free booking with doorstep delivery. Thousands of travelers in ${cn} choose GsTravalio every month.`,
                    `Planning a road trip from ${cn}? Rent a self-drive car and hit the highway. Our vendors in ${cn} offer outstation-friendly vehicles with generous km limits and comprehensive insurance coverage. Weekend plans, week-long adventures — we've got you covered.`,
                ],
            ],
        },
        bike: {
            label: 'bike rental',
            contents: [
                [
                    `Bike rental in ${cn} is the most convenient and affordable way to get around. GsTravalio offers scooters starting at ₹250/day and motorcycles from ₹400/day. Perfect for daily commutes, college trips, food delivery, or exploring ${cn}'s streets and neighborhoods.`,
                    `Our ${cn} two-wheeler fleet includes popular models like Honda Activa, TVS Jupiter for easy scooting, Royal Enfield Classic for road trips, and KTM Duke for performance enthusiasts. Every bike comes with valid insurance and a free helmet.`,
                    `Skip the traffic jams and parking hassles in ${cn} — rent a bike or scooter from GsTravalio. Daily, weekly, and monthly plans available with flexible pickup and drop locations. Zero deposit required at select vendors in ${cn}.`,
                ],
                [
                    `Two-wheeler rental in ${cn} from GsTravalio gives you unmatched flexibility. Whether you need a scooter for a few hours or a motorcycle for a week-long trip, our verified vendors in ${cn} have the perfect ride at transparent prices.`,
                    `${cn} is best explored on two wheels. Navigate narrow lanes, park anywhere, and save on fuel costs. GsTravalio's bike rental in ${cn} includes well-maintained scooters, standard bikes, and premium motorcycles — all with doorstep delivery.`,
                    `Students, professionals, and tourists in ${cn} love GsTravalio's bike rental service. Affordable daily rates, zero hidden charges, and 24/7 support make us the top choice for two-wheeler rentals in the city.`,
                ],
                [
                    `Need a scooty or bike in ${cn}? GsTravalio has you covered with verified vendors offering the latest models at best prices. Honda Activa, Royal Enfield, KTM Duke, Yamaha FZ — pick your ride and explore ${cn} your way.`,
                    `Bike rental in ${cn} starts at just ₹250/day on GsTravalio. That's cheaper than cab fares! Rent by the day, week, or month. All bikes are serviced, insured, and ready to ride. Free helmets provided with every rental.`,
                    `Whether you're commuting to work or heading out for a weekend adventure from ${cn}, our two-wheeler rental service has the right bike for every occasion. Flexible plans, easy booking, and trusted vendors across ${cn}.`,
                ],
            ],
        },
        chauffeur: {
            label: 'chauffeur service',
            contents: [
                [
                    `Professional chauffeur services in ${cn} by GsTravalio. Our trained, background-verified drivers provide safe, comfortable rides in premium vehicles. Perfect for corporate travel, airport pickups, wedding events, and city tours across ${cn}.`,
                    `Why drive when you can ride in style? GsTravalio's chauffeur service in ${cn} offers luxury sedans, executive SUVs, and spacious MPVs with professional drivers. Fixed pricing — no surge, no hidden charges. Available for hourly, daily, and outstation bookings.`,
                    `Book a chauffeur in ${cn} with just a few clicks. GsTravalio connects you with professional drivers who know the city, maintain punctuality, and ensure a premium travel experience. Corporate packages with monthly billing are also available for ${cn} businesses.`,
                ],
                [
                    `${cn} chauffeur service from GsTravalio — the smarter alternative to ride-hailing apps. Fixed rates, professional drivers, and premium vehicles for every occasion. Whether it's an airport transfer, a wedding, or a full-day city tour, we have the right package for you.`,
                    `Our chauffeur fleet in ${cn} includes Mercedes E-Class, BMW 5 Series, Toyota Camry, and other premium vehicles. Every driver is verified, experienced, and customer-rated. Real-time tracking and 24/7 support included with every booking.`,
                    `Corporate clients in ${cn} trust GsTravalio for executive transportation. Centralized billing, dedicated account managers, and guaranteed availability make us the preferred chauffeur partner for leading companies across the city.`,
                ],
                [
                    `Looking for a reliable driver service in ${cn}? GsTravalio provides experienced chauffeurs with luxury vehicles for all your travel needs. Airport pickups, corporate meetings, weddings, and outstation trips — we handle it all professionally.`,
                    `Chauffeur-driven cars in ${cn} offer the ultimate convenience. No parking worries, no navigation stress, and no fatigue. Just sit back and enjoy the ride. GsTravalio's ${cn} chauffeur service is available around the clock, 365 days a year.`,
                    `Special occasions in ${cn} deserve special rides. Book a decorated luxury car with a professional chauffeur for weddings, anniversaries, and VIP events. GsTravalio ensures every detail is perfect — from vehicle presentation to driver professionalism.`,
                ],
            ],
        },
    };

    const service = serviceMap[serviceType] || serviceMap.car;
    const contentSet = service.contents[v];

    return {
        label: service.label,
        paragraphs: contentSet,
    };
}

/* ─── VEHICLE SEO CONTENT ────────────────────────────────── */
export function generateVehicleContent(vehicleName, cityName, vehicle) {
    const vn = vehicleName;
    const cn = cityName;
    const v = hashIndex(vn + cn, 2);

    const descriptions = [
        [
            `Rent ${vn} in ${cn} starting at just ₹${vehicle?.price || '1,500'}/day from verified vendors on GsTravalio. This ${vehicle?.fuel || 'Petrol'} ${vehicle?.transmission || 'Manual'} vehicle comfortably seats ${vehicle?.seats || 5} passengers and is perfect for both city driving and outstation trips.`,
            `The ${vn} is one of the most popular rental choices in ${cn} — and for good reason. With its ${vehicle?.fuel?.toLowerCase() || 'fuel'}-efficient engine, ${vehicle?.transmission?.toLowerCase() || 'smooth'} transmission, and spacious cabin, it delivers comfort and reliability on every drive. All ${vn} rentals on GsTravalio come with mandatory insurance and 24/7 roadside assistance.`,
            `Why rent ${vn} from GsTravalio? Competitive pricing from multiple verified vendors in ${cn}, transparent km limits and fuel policies, doorstep delivery at most locations, and the flexibility to extend or modify your booking anytime. Book your ${vn} today and experience the difference.`,
        ],
        [
            `The ${vn} is available for self-drive rental in ${cn} through GsTravalio's network of verified vendors. With ${vehicle?.seats || 5} comfortable seats, ${vehicle?.fuel || 'Petrol'} engine, and ${vehicle?.transmission || 'Manual'} transmission, it's ideal for ${vehicle?.seats > 5 ? 'family trips and group travel' : 'daily commutes and weekend getaways'}.`,
            `Rated ${vehicle?.rating || 4.5}/5 by ${vehicle?.reviews || 50}+ renters, the ${vn} consistently ranks among the top choices in ${cn}. Its combination of comfort, fuel efficiency, and driving dynamics makes it suitable for everyone — from first-time renters to experienced road trippers.`,
            `Booking a ${vn} in ${cn} takes less than 2 minutes on GsTravalio. Simply select your dates, compare prices from multiple vendors, and confirm your booking. Free cancellation available up to 24 hours before pickup. Need the car urgently? Same-day booking available at select ${cn} vendors.`,
        ],
    ];

    return {
        paragraphs: descriptions[v],
    };
}

/* ─── VENDOR SEO CONTENT ─────────────────────────────────── */
export function generateVendorContent(vendorName, cityName, vendor) {
    const vn = vendorName;
    const cn = cityName;
    const v = hashIndex(vn, 2);

    const descriptions = [
        [
            `${vn} is a verified rental vendor on GsTravalio, serving customers across ${cn} with a fleet of ${vendor?.vehicles || 15}+ well-maintained vehicles. Offering ${vendor?.services?.join(', ') || 'Car Rental and Bike Rental'} services, ${vn} is rated ${vendor?.rating || 4.5}/5 by satisfied customers.`,
            `What makes ${vn} stand out? Competitive pricing, on-time delivery, clean and well-serviced vehicles, and responsive customer support. Whether you need a car for a day or a month, ${vn} in ${cn} provides flexible rental plans to suit your needs.`,
            `All vehicles from ${vn} are covered by comprehensive insurance and come with 24/7 GsTravalio roadside assistance. The vendor has been verified through our rigorous background check process, ensuring you can rent with complete confidence.`,
        ],
        [
            `${vn} provides premium vehicle rental services in ${cn} through the GsTravalio marketplace. With a growing fleet of ${vendor?.vehicles || 15}+ vehicles and a customer rating of ${vendor?.rating || 4.5}/5, they are among the top-rated vendors in the city.`,
            `Customers choose ${vn} for their transparency, vehicle quality, and hassle-free experience. From airport pickups to outstation rentals, ${vn} handles all types of bookings with professionalism. ${vendor?.services?.length > 1 ? `They specialize in ${vendor.services.join(' and ')}.` : ''}`,
            `Booking a vehicle from ${vn} is simple — browse their fleet on GsTravalio, select your dates, and confirm online. Doorstep delivery available within ${cn} city limits. Corporate and monthly packages also available for businesses.`,
        ],
    ];

    return {
        paragraphs: descriptions[v],
    };
}

/* ─── ENHANCED FAQ GENERATOR ─────────────────────────────── */
export function generateCityFAQs(cityName) {
    return [
        { question: `How to rent a car in ${cityName}?`, answer: `Renting a car in ${cityName} is simple with GsTravalio. Browse available vehicles, select your dates, upload your driving license and ID proof, and confirm your booking. You can pick up the car from the vendor or opt for doorstep delivery within ${cityName}.` },
        { question: `Is a driver available for hire in ${cityName}?`, answer: `Yes, GsTravalio offers professional chauffeur services in ${cityName}. You can book a driver with a luxury sedan, SUV, or MPV for airport transfers, corporate travel, weddings, or city tours. All drivers are background-verified and experienced.` },
        { question: `Do you provide bike rental in ${cityName}?`, answer: `Absolutely! GsTravalio offers scooter and motorcycle rentals in ${cityName} starting from ₹250/day. Choose from popular models like Honda Activa, Royal Enfield Classic, and KTM Duke. Helmets and insurance are included with every rental.` },
        { question: `What documents are required to rent a vehicle in ${cityName}?`, answer: `You need a valid Indian driving license (original), Aadhaar Card or Passport for identity verification, and a credit/debit card for the security deposit. Some vendors in ${cityName} also accept UPI for deposits. International tourists need an International Driving Permit (IDP).` },
        { question: `What is the minimum rental period in ${cityName}?`, answer: `Most vendors in ${cityName} offer a minimum 24-hour rental period. Some vendors also offer half-day (12-hour) and hourly rental options. Weekly and monthly plans are available at discounted rates.` },
        { question: `Can I get doorstep delivery in ${cityName}?`, answer: `Yes, many GsTravalio vendors in ${cityName} offer free doorstep delivery and pickup within city limits. For locations outside the city, a nominal delivery charge may apply. Delivery is available 24/7 at most vendors.` },
    ];
}

export function generateLocationFAQs(cityName, serviceLabel) {
    return [
        { question: `How much does ${serviceLabel.toLowerCase()} cost in ${cityName}?`, answer: `${serviceLabel} prices in ${cityName} vary by vehicle type and rental duration. Cars start from ₹1,200/day, bikes from ₹250/day, and chauffeur services from ₹2,500/day. Compare prices from multiple vendors on GsTravalio for the best deals.` },
        { question: `Is ${serviceLabel.toLowerCase()} available for outstation trips from ${cityName}?`, answer: `Yes, most vendors in ${cityName} allow outstation travel. Ensure you check the rental terms for km limits and outstation policies during booking. GsTravalio recommends confirming with the vendor before your trip.` },
        { question: `What documents do I need for ${serviceLabel.toLowerCase()} in ${cityName}?`, answer: `A valid driving license, Aadhaar Card or Passport, and a security deposit are required. For chauffeur bookings, only an ID proof is needed. All document verification is done digitally on GsTravalio.` },
        { question: `Can I cancel or modify my ${serviceLabel.toLowerCase()} booking?`, answer: `Yes, free cancellation is available up to 24 hours before the scheduled pickup. Modifications to dates, vehicle type, or location can be requested through GsTravalio's support team.` },
    ];
}

export function generateVehicleFAQs(vehicleName, cityName, vehicle) {
    return [
        { question: `How much does it cost to rent a ${vehicleName} in ${cityName}?`, answer: `The ${vehicleName} is available for rent in ${cityName} starting from ₹${vehicle?.price || '1,500'}/day. Prices may vary based on the vendor, rental duration, and season. Compare prices from multiple verified vendors on GsTravalio.` },
        { question: `Is insurance included with ${vehicleName} rental?`, answer: `Yes, all ${vehicleName} rentals on GsTravalio come with mandatory third-party insurance. Many vendors also offer comprehensive coverage with reduced damage waiver for an additional ₹200-500/day.` },
        { question: `Can I take a rented ${vehicleName} on an outstation trip from ${cityName}?`, answer: `Most vendors allow outstation travel with the ${vehicleName}. Please check the rental terms during booking for km limits and outstation charges. Confirm with the vendor if you plan to cross state borders.` },
        { question: `What fuel type does the ${vehicleName} use?`, answer: `The ${vehicleName} available on GsTravalio runs on ${vehicle?.fuel || 'Petrol'}. The standard fuel policy is full-to-full — you pick up with a full tank and return it full. Extra fuel charges apply if the tank is not returned full.` },
    ];
}

export function generateVendorFAQs(vendorName, cityName) {
    return [
        { question: `Is ${vendorName} a verified vendor?`, answer: `Yes, ${vendorName} has been verified through GsTravalio's rigorous vendor verification process. This includes business registration checks, vehicle inspection, insurance verification, and customer reviews validation.` },
        { question: `How can I contact ${vendorName}?`, answer: `You can reach ${vendorName} through the GsTravalio platform. Book a vehicle and you'll receive the vendor's contact details. Our 24/7 support team is also available to assist with any queries about ${vendorName}'s services.` },
        { question: `Does ${vendorName} offer doorstep delivery in ${cityName}?`, answer: `Most GsTravalio vendors including ${vendorName} offer doorstep delivery within ${cityName} city limits. Delivery availability and charges can be confirmed during the booking process.` },
        { question: `Can I book a vehicle from ${vendorName} for multiple days?`, answer: `Yes, ${vendorName} offers flexible rental plans — daily, weekly, and monthly. Longer rentals typically come with 15-25% discounts. Contact through GsTravalio for custom duration requests.` },
    ];
}

/* ─── HOME PAGE FAQ ──────────────────────────────────────── */
export function generateHomeFAQs() {
    return [
        { question: 'How to rent a car on GsTravalio?', answer: 'Renting a car on GsTravalio is easy. Browse our fleet of verified cars, select your city, choose your pickup and drop dates, compare prices from multiple vendors, and confirm your booking online. You can also get doorstep delivery in most cities.' },
        { question: 'Is self-drive available on GsTravalio?', answer: 'Yes! GsTravalio specializes in self-drive vehicle rentals. You can rent cars, bikes, and scooters for self-drive across 50+ Indian cities. All you need is a valid driving license and ID proof.' },
        { question: 'Do you provide bike rental?', answer: 'Absolutely! We offer scooter and motorcycle rentals starting from ₹250/day. Choose from popular models like Honda Activa, Royal Enfield Classic, KTM Duke, and more. Helmets and insurance are included.' },
        { question: 'Do you provide chauffeur service?', answer: 'Yes, GsTravalio offers professional chauffeur services with luxury vehicles. Available for airport transfers, corporate travel, weddings, and city tours. All drivers are background-verified and experienced.' },
        { question: 'What documents are required for booking?', answer: 'You need a valid Indian driving license (original), Aadhaar Card or Passport for identity verification, and a credit/debit card for the security deposit. For chauffeur bookings, only an ID proof is needed.' },
        { question: 'Is booking instant on GsTravalio?', answer: 'Most bookings on GsTravalio are confirmed instantly. Once you complete the online booking and payment, you receive an immediate confirmation with vendor details and pickup instructions.' },
    ];
}

/* ─── CAR RENTAL PAGE FAQ ────────────────────────────────── */
export function generateCarRentalFAQs() {
    return [
        { question: 'How much does it cost to rent a car?', answer: 'Car rental prices on GsTravalio start from ₹999/day for hatchbacks, ₹1,499/day for sedans, ₹2,499/day for SUVs, and ₹5,999/day for luxury cars. Prices vary by city, vendor, and rental duration. Weekly and monthly discounts are available.' },
        { question: 'What types of cars are available for rent?', answer: 'GsTravalio offers a wide range of self-drive cars including hatchbacks (Maruti Swift, i10), sedans (Hyundai Verna, Honda City), SUVs (Creta, Seltos, Innova), and luxury vehicles (Mercedes, BMW). All cars are well-maintained and fully insured.' },
        { question: 'Can I rent a car for outstation travel?', answer: 'Yes, most vendors on GsTravalio allow outstation travel. Check the rental terms for km limits, fuel policy, and outstation charges during booking. Unlimited km packages are also available at select vendors.' },
        { question: 'Is insurance included with car rental?', answer: 'All car rentals on GsTravalio include mandatory third-party insurance. Many vendors also offer comprehensive coverage at an additional ₹200-500/day for complete peace of mind.' },
        { question: 'Do I get doorstep delivery for car rental?', answer: 'Yes! Most vendors offer free doorstep delivery and pickup within city limits. For locations outside the city, a nominal delivery charge may apply. 24/7 delivery is available at many vendors.' },
    ];
}

/* ─── BIKE RENTAL PAGE FAQ ───────────────────────────────── */
export function generateBikeRentalFAQs() {
    return [
        { question: 'How much does bike rental cost?', answer: 'Scooter rentals start from ₹250/day and motorcycle rentals from ₹400/day on GsTravalio. Weekly plans start from ₹1,500 and monthly plans from ₹4,000. Prices vary by model and city.' },
        { question: 'What bikes are available for rent?', answer: 'GsTravalio offers scooters (Honda Activa, TVS Jupiter, Suzuki Access), standard bikes (Hero Splendor, Honda Shine), sports bikes (KTM Duke, Yamaha FZ), and touring bikes (Royal Enfield Classic 350, Himalayan). All come with helmets and insurance.' },
        { question: 'Do I need a license to rent a bike?', answer: 'Yes, a valid Indian driving license with two-wheeler endorsement is required for both scooters and motorcycles. International tourists need an International Driving Permit (IDP) along with their original license.' },
        { question: 'Is helmet provided with bike rental?', answer: 'Yes, all bike and scooter rentals on GsTravalio include at least one free ISI-certified helmet. Additional helmets for pillion riders can be requested at ₹50/day at most vendors.' },
        { question: 'Can I rent a bike for food delivery or work?', answer: 'Yes, many vendors on GsTravalio offer commercial-use rental plans for food delivery, courier services, and daily commuting. Monthly plans with higher km limits are available for commercial users.' },
    ];
}

/* ─── CHAUFFEUR SERVICE FAQ ──────────────────────────────── */
export function generateChauffeurFAQs() {
    return [
        { question: 'How to book a chauffeur service?', answer: 'Booking a chauffeur on GsTravalio is simple. Select your city, choose the vehicle type, enter your pickup location and time, and confirm your booking. You can book for hourly, half-day, full-day, or outstation trips.' },
        { question: 'Are chauffeur drivers verified?', answer: 'Yes, all GsTravalio chauffeur drivers undergo rigorous background verification, license validation, and professional training. They are experienced, well-groomed, punctual, and rated by previous customers.' },
        { question: 'What vehicles are available for chauffeur service?', answer: 'Our chauffeur fleet includes premium sedans (Toyota Camry, Honda City), luxury cars (Mercedes E-Class, BMW 5 Series), SUVs (Toyota Innova Crysta, Fortuner), and spacious MPVs for group travel. All vehicles are air-conditioned and well-maintained.' },
        { question: 'Is chauffeur service available for weddings?', answer: 'Yes! GsTravalio offers premium decorated wedding cars with professional chauffeurs. Available options include luxury sedans, SUVs, and vintage-style vehicles. Advance booking is recommended for wedding dates.' },
        { question: 'Do you offer corporate chauffeur packages?', answer: 'Yes, GsTravalio provides corporate chauffeur packages with centralized billing, dedicated account managers, guaranteed availability, and monthly invoicing. Contact our corporate team for customized plans.' },
    ];
}

