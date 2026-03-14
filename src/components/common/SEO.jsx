import { useEffect } from 'react';

/**
 * Custom SEO component — no external dependencies needed.
 * Sets document title, meta tags, and optional JSON-LD structured data.
 */
const SEO = ({
    title = "GsTravalio — India's Smart Car & Bike Rental Marketplace",
    description = "Rent cars, bikes, and chauffeur services from verified vendors across India. Best prices guaranteed on GsTravalio.",
    keywords = "car rental India, bike rental, self-drive car, chauffeur service, GsTravalio, vehicle rental",
    canonicalUrl,
    ogImage = "https://gstravalio.com/og-image.png",
    jsonLd,
}) => {
    const siteUrl = "https://gstravalio.com";
    const fullUrl = canonicalUrl ? `${siteUrl}${canonicalUrl}` : siteUrl;

    useEffect(() => {
        document.title = title;

        const setMeta = (attr, key, content) => {
            let el = document.querySelector(`meta[${attr}="${key}"]`);
            if (!el) {
                el = document.createElement('meta');
                el.setAttribute(attr, key);
                document.head.appendChild(el);
            }
            el.setAttribute('content', content);
        };

        setMeta('name', 'description', description);
        setMeta('name', 'keywords', keywords);

        // Open Graph
        setMeta('property', 'og:title', title);
        setMeta('property', 'og:description', description);
        setMeta('property', 'og:url', fullUrl);
        setMeta('property', 'og:image', ogImage);
        setMeta('property', 'og:type', 'website');

        // Twitter
        setMeta('name', 'twitter:title', title);
        setMeta('name', 'twitter:description', description);
        setMeta('name', 'twitter:url', fullUrl);

        // Canonical
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.setAttribute('rel', 'canonical');
            document.head.appendChild(canonical);
        }
        canonical.setAttribute('href', fullUrl);

        // JSON-LD Structured Data
        const ldId = 'gst-jsonld';
        let ldScript = document.getElementById(ldId);
        if (jsonLd) {
            const payload = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
            if (!ldScript) {
                ldScript = document.createElement('script');
                ldScript.id = ldId;
                ldScript.type = 'application/ld+json';
                document.head.appendChild(ldScript);
            }
            ldScript.textContent = JSON.stringify(payload.length === 1 ? payload[0] : payload);
        } else if (ldScript) {
            ldScript.remove();
        }

        return () => {
            const el = document.getElementById(ldId);
            if (el) el.remove();
        };
    }, [title, description, keywords, fullUrl, ogImage, jsonLd]);

    return null;
};

export default SEO;
