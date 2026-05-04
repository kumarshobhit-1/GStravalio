import React, { useState, useEffect } from 'react';
import { Calendar, Clock, ArrowRight, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import SEO from '../components/common/SEO';
import { useToast } from '../components/common/ToastContext';
import { blogService } from '../services/blogService';
import { blogCategories } from '../data/blogData';
import './Blog.css';

const POSTS_PER_PAGE = 9;

const Blog = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [email, setEmail] = useState('');
    const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE);
    const [allPosts, setAllPosts] = useState([]);
    const { showToast } = useToast();

    // Load posts from Firestore
    useEffect(() => {
        blogService.getAll().then(setAllPosts).catch(() => {});
    }, []);

    // Reset visible count when category or search changes
    useEffect(() => {
        setVisibleCount(POSTS_PER_PAGE);
    }, [activeCategory, searchQuery]);

    const filtered = allPosts.filter(p => {
        const matchesCat = activeCategory === 'All' || p.category === activeCategory;
        const matchesSearch = !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase()) || (p.excerpt || '').toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
    });

    const visiblePosts = filtered.slice(0, visibleCount);
    const hasMore = visibleCount < filtered.length;
    const featured = allPosts.filter(p => p.featured);

    const handleNewsletterSubscribe = () => {
        if (!email.trim()) {
            showToast('Please enter your email address to subscribe.', 'error');
            return;
        }

        showToast('Thank you for subscribing! You will receive updates soon.', 'success');
        setEmail('');
    };

    // Category counts
    const catCounts = {};
    allPosts.forEach(p => { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });

    return (
        <div className="blog-page">
            <SEO
                title="GsTravalio Blog — Travel Tips, City Guides & Rental Insights"
                description="Explore travel tips, city guides, rental hacks, and industry insights on the GsTravalio blog. Updated weekly."
                keywords="travel blog India, car rental tips, city travel guide, bike rental blog, GsTravalio blog"
                canonicalUrl="/blog"
            />
            <Navbar />

            <section className="blog-hero">
                <div className="container">
                    <h1>Gs<span className="text-saffron">Travalio</span> Blog</h1>
                    <p>Travel tips, city guides, rental hacks, and industry insights for smarter travel</p>
                    <div className="blog-hero-stats">
                        <span>{allPosts.length} Articles</span>
                        <span>•</span>
                        <span>{blogCategories.length - 1} Categories</span>
                        <span>•</span>
                        <span>Updated Weekly</span>
                    </div>
                </div>
            </section>

            <section className="blog-content">
                <div className="container">
                    {/* Search */}
                    <div className="blog-search-wrapper">
                        <Search size={18} className="blog-search-icon" />
                        <input
                            type="text"
                            className="blog-search-input"
                            placeholder="Search articles..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {searchQuery && (
                            <button className="blog-search-clear" onClick={() => setSearchQuery('')}>✕</button>
                        )}
                    </div>

                    {/* Category Filters */}
                    <div className="blog-filters">
                        {blogCategories.map(cat => (
                            <button
                                key={cat.slug}
                                className={`blog-filter-btn ${activeCategory === cat.name ? 'active' : ''}`}
                                onClick={() => setActiveCategory(cat.name)}
                            >
                                {cat.name}
                                {cat.name !== 'All' && catCounts[cat.name] && (
                                    <span className="filter-count">{catCounts[cat.name]}</span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Featured Posts */}
                    {activeCategory === 'All' && !searchQuery && featured.length > 0 && (
                        <div className="blog-featured-section">
                            <h2>⭐ Featured <span className="text-saffron">Articles</span></h2>
                            <div className="blog-grid blog-featured-grid">
                                {featured.map(post => (
                                    <Link key={post.id} to={`/blog/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <article className="blog-card featured-card">
                                            <div className="blog-card-image">
                                                {post.image ? (
                                                    <img src={post.image} alt={post.title} className="blog-card-cover" loading="lazy" />
                                                ) : (
                                                    <span className="blog-emoji">{post.emoji || '📰'}</span>
                                                )}
                                                <span className="blog-card-category">{post.category}</span>
                                                <span className="featured-badge">⭐ Featured</span>
                                            </div>
                                            <div className="blog-card-body">
                                                <div className="blog-card-meta">
                                                    <span><Calendar size={13} /> {post.date}</span>
                                                    <span><Clock size={13} /> {post.readTime}</span>
                                                </div>
                                                <h3>{post.title}</h3>
                                                <p>{post.excerpt}</p>
                                                <span className="blog-read-more">Read Full Article <ArrowRight size={16} /></span>
                                            </div>
                                        </article>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* All Posts */}
                    <h2 className="blog-section-title">
                        {activeCategory === 'All' ? '📚 All' : `📂 ${activeCategory}`} <span className="text-saffron">Articles</span>
                        <span className="blog-count">({filtered.length})</span>
                    </h2>

                    {filtered.length === 0 ? (
                        <div className="blog-empty">
                            <p>🔍 No articles found. Try a different search or category.</p>
                        </div>
                    ) : (
                        <>
                            <div className="blog-grid">
                                {visiblePosts.map(post => (
                                    <Link key={post.id} to={`/blog/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <article className="blog-card">
                                            <div className="blog-card-image">
                                                {post.image ? (
                                                    <img src={post.image} alt={post.title} className="blog-card-cover" loading="lazy" />
                                                ) : (
                                                    <span className="blog-emoji">{post.emoji || '📰'}</span>
                                                )}
                                                <span className="blog-card-category">{post.category}</span>
                                            </div>
                                            <div className="blog-card-body">
                                                <div className="blog-card-meta">
                                                    <span><Calendar size={13} /> {post.date}</span>
                                                    <span><Clock size={13} /> {post.readTime}</span>
                                                </div>
                                                <h3>{post.title}</h3>
                                                <p>{post.excerpt}</p>
                                                <span className="blog-read-more">Read More <ArrowRight size={16} /></span>
                                            </div>
                                        </article>
                                    </Link>
                                ))}
                            </div>

                            {/* Load More */}
                            {hasMore && (
                                <div className="blog-load-more">
                                    <Button variant="outline" onClick={() => setVisibleCount(prev => prev + POSTS_PER_PAGE)}>
                                        Load More Articles ({filtered.length - visibleCount} remaining)
                                    </Button>
                                </div>
                            )}
                        </>
                    )}

                    {/* Newsletter / Lead Capture */}
                    <div className="blog-newsletter">
                        <h3>Stay in the <span className="text-saffron">Loop</span></h3>
                        <p>Get travel tips, exclusive deals, and GsTravalio updates delivered weekly to your inbox. Join 5,000+ subscribers.</p>
                        <div className="newsletter-form">
                            <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                            <Button variant="saffron" onClick={handleNewsletterSubscribe}>Subscribe</Button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Blog;
