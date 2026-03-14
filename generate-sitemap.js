import { writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

// Convert current module URL to path
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Data imports
// Note: using relative paths to compiled or source requires babel/vite normally. 
// Since this is a simple script, we'll parse the data files directly or mock what's needed for the generator.
import { allCities, serviceTypes, vendorData, leadKeywords } from './GsTravalio/src/data/seoData.js';
import { vehicleData } from './GsTravalio/src/data/vehicleData.js';

const SITE_URL = 'https://gstravalio.com';

const sitemap = [];

function addUrl(path, priority = '0.8') {
    sitemap.push(`  <url>\n    <loc>${SITE_URL}${path}</loc>\n    <lastmod>${new Date().toISOString()}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`);
}

// 1. Core Pages
addUrl('/', '1.0');
addUrl('/car-rental', '0.9');
addUrl('/bike-rental', '0.9');
addUrl('/chauffeur', '0.9');
addUrl('/cities', '0.9');
addUrl('/contact', '0.8');
addUrl('/about', '0.8');
addUrl('/faq', '0.8');

// 2. City Pages & GMB Style Location SEO Pages
allCities.forEach(city => {
    // City Page
    addUrl(`/city/${city.slug}`, '0.9');

    // Core Service URLs per city
    Object.keys(serviceTypes).forEach(serviceKey => {
        addUrl(`/${city.slug}-${serviceKey}`, '0.8'); // delhi-car-rental
        addUrl(`/${serviceKey}-${city.slug}`, '0.8'); // car-rental-delhi
    });

    // Sub-areas (popular hubs - generated dynamically for high priority cities)
    const areas = ['airport', 'railway-station', 'downtown'];
    areas.forEach(area => {
        addUrl(`/${city.slug}-${area}-car-rental`, '0.7');
        addUrl(`/${city.slug}-${area}-bike-rental`, '0.7');
    });
});

// 3. Vehicles
vehicleData.forEach(vehicle => {
    // Each vehicle usually maps via /vehicle/creta-delhi etc.
    // For sitemap, we'll map top vehicles across top cities
    const topCities = ['delhi', 'mumbai', 'bangalore', 'goa', 'jaipur'];
    topCities.forEach(citySlug => {
        const slug = `${vehicle.name.toLowerCase().replace(/\s+/g, '-')}-${citySlug}`;
        addUrl(`/vehicle/${slug}`, '0.7');
    });
});

// 4. Vendors
vendorData.forEach(vendor => {
    addUrl(`/vendor/${vendor.slug}`, '0.6');
});

// 5. Lead Keywords
leadKeywords.forEach(lead => {
    addUrl(`/lead/${lead.slug}`, '0.9'); // Highly targeted keywords
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.join('\n')}
</urlset>`;

const outputPath = resolve(__dirname, './public/sitemap.xml');
writeFileSync(outputPath, xml);

console.log(`✅ Sitemap successfully generated with ${sitemap.length} URLs at ${outputPath}`);
