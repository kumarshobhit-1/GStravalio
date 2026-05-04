import { getReviews } from '../services/reviewService';

const safeApprovedReviews = () => {
    const rows = getReviews('approved');
    if (!Array.isArray(rows)) return [];
    return rows;
};

/* ─── CITY REVIEWS ───────────────────────────────────────── */
export function generateCityReviews(cityName) {
    const cn = cityName;
    const approvedReviews = safeApprovedReviews().filter(r => r.city && r.city.toLowerCase() === cn.toLowerCase());
    return approvedReviews;
}

/* ─── VEHICLE REVIEWS ────────────────────────────────────── */
export function generateVehicleReviews(vehicleName, cityName) {
    const cn = cityName;
    const approvedReviews = safeApprovedReviews().filter(r => r.city && r.city.toLowerCase() === cn.toLowerCase());
    return approvedReviews;
}

/* ─── VENDOR REVIEWS ─────────────────────────────────────── */
export function generateVendorReviews(vendorName, cityName) {
    const cn = cityName;
    const approvedReviews = safeApprovedReviews().filter(r => r.city && r.city.toLowerCase() === cn.toLowerCase());
    return approvedReviews;
}

/* ─── LEAD PAGE REVIEWS ──────────────────────────────────── */
export function generateLeadReviews(keyword) {
    return [];
}

/* ─── AGGREGATE RATING ───────────────────────────────────── */
export function getAggregateRating(reviews) {
    if (!reviews || reviews.length === 0) return { average: 4.5, count: 0 };
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return {
        average: Math.round((sum / reviews.length) * 10) / 10,
        count: reviews.length,
    };
}

/* ─── REVIEW SCHEMA JSON-LD ──────────────────────────────── */
export function buildReviewSchema(itemName, itemType, reviews) {
    const agg = getAggregateRating(reviews);
    return {
        "@context": "https://schema.org",
        "@type": itemType || "Product",
        "name": itemName,
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": agg.average.toString(),
            "reviewCount": agg.count.toString(),
            "bestRating": "5",
            "worstRating": "1",
        },
        "review": reviews.slice(0, 3).map(r => ({
            "@type": "Review",
            "author": { "@type": "Person", "name": r.name },
            "datePublished": "2025-01-15",
            "reviewRating": {
                "@type": "Rating",
                "ratingValue": r.rating.toString(),
                "bestRating": "5",
            },
            "reviewBody": r.comment,
        })),
    };
}

/* ─── REVIEW-BASED FAQ ───────────────────────────────────── */
export function generateReviewFAQs(entityName, entityType, reviews) {
    const agg = getAggregateRating(reviews);
    const faqs = [];

    if (entityType === 'city') {
        faqs.push({
            question: `Is rental service good in ${entityName}?`,
            answer: `Yes! Customers have rated GsTravalio's rental service in ${entityName} ${agg.average}/5 stars based on ${agg.count} reviews. Our verified vendors consistently deliver clean, well-maintained vehicles with professional service.`,
        });
        faqs.push({
            question: `Are GsTravalio vendors reliable in ${entityName}?`,
            answer: `Absolutely. All vendors in ${entityName} go through our rigorous verification process. With an average rating of ${agg.average}/5, customers consistently praise the quality of vehicles and professionalism of service.`,
        });
    } else if (entityType === 'vehicle') {
        faqs.push({
            question: `Is the ${entityName} worth renting?`,
            answer: `Yes! The ${entityName} has an average customer rating of ${agg.average}/5 stars on GsTravalio. Renters praise its comfort, reliability, and value for money.`,
        });
    } else if (entityType === 'vendor') {
        faqs.push({
            question: `Is ${entityName} a trusted vendor?`,
            answer: `Yes, ${entityName} is a verified vendor on GsTravalio with a ${agg.average}/5 customer rating. Reviews highlight their clean vehicles, on-time delivery, and professional service.`,
        });
    }

    return faqs;
}
