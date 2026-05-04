import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, Share2, Twitter, Linkedin, Facebook, Copy, Tag, Heart, ThumbsUp, Bookmark, ChevronLeft, ChevronRight, Eye, ArrowUp } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import { useToast } from '../components/common/ToastContext';
import { blogService } from '../services/blogService';
import { blogCategories } from '../data/blogData';
import './BlogPost.css';

const BlogPost = () => {
    const { slug } = useParams();
    const [post, setPost] = useState(null);
    const [allPosts, setAllPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [email, setEmail] = useState('');
    const [readProgress, setReadProgress] = useState(0);
    const [reactions, setReactions] = useState({ like: 0, helpful: 0, bookmark: false });
    const [reacted, setReacted] = useState({ like: false, helpful: false });
    const [copySuccess, setCopySuccess] = useState(false);
    const articleRef = useRef(null);
    const { showToast } = useToast();

    // Load post from Firestore
    useEffect(() => {
        setLoading(true);
        Promise.all([
            blogService.getBySlug(slug),
            blogService.getAll(),
        ]).then(([foundPost, posts]) => {
            setPost(foundPost);
            setAllPosts(posts);
        }).catch(() => {}).finally(() => setLoading(false));
    }, [slug]);

    // Reading progress bar
    useEffect(() => {
        const handleScroll = () => {
            if (!articleRef.current) return;
            const el = articleRef.current;
            const rect = el.getBoundingClientRect();
            const totalHeight = el.scrollHeight;
            const scrolled = Math.max(0, -rect.top);
            const progress = Math.min(100, (scrolled / (totalHeight - window.innerHeight)) * 100);
            setReadProgress(progress);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [slug]);

    // Reset state on slug change
    useEffect(() => {
        setReadProgress(0);
        setReactions({ like: 0, helpful: 0, bookmark: false });
        setReacted({ like: false, helpful: false });
        setCopySuccess(false);
        setEmail('');
    }, [slug]);

    if (loading) {
        return (
            <div className="blog-post-page">
                <Navbar />
                <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
                    <p style={{ color: '#94a3b8' }}>Loading article...</p>
                </div>
                <Footer />
            </div>
        );
    }

    if (!post) {
        return (
            <div className="blog-post-page">
                <Navbar />
                <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
                    <h1>Article Not Found</h1>
                    <p>The blog post you're looking for doesn't exist.</p>
                    <Link to="/blog"><Button variant="saffron" style={{ marginTop: '1rem' }}>Back to Blog</Button></Link>
                </div>
                <Footer />
            </div>
        );
    }

    const relatedPosts = allPosts.filter(p => p.id !== post.id && p.category === post.category).slice(0, 3);
    const recentPosts = [...allPosts].slice(0, 5);
    const contentBlocks = Array.isArray(post.content) ? post.content : [];
    const postImages = Array.isArray(post.images) && post.images.length > 0
        ? post.images.filter(Boolean)
        : (post.image ? [post.image] : []);
    const headings = contentBlocks.filter(b => b.type === 'heading');
    const postIndex = allPosts.findIndex(p => p.id === post.id);
    const prevPost = postIndex < allPosts.length - 1 ? allPosts[postIndex + 1] : null;
    const nextPost = postIndex > 0 ? allPosts[postIndex - 1] : null;
    const wordCount = typeof post.content === 'string' ? Math.ceil(post.content.split(/\s+/).length) : contentBlocks.reduce((acc, b) => acc + (b.text || '').split(/\s+/).length, 0);

    const catCounts = {};
    allPosts.forEach(p => { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });

    const authorInitials = post.author.split(' ').map(n => n[0]).join('');

    const copyUrl = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
    };

    const shareTwitter = () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`, '_blank');
    const shareLinkedIn = () => window.open(`https://linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, '_blank');
    const shareFacebook = () => window.open(`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');

    const handleReaction = (type) => {
        if (reacted[type]) return;
        setReactions(prev => ({ ...prev, [type]: prev[type] + 1 }));
        setReacted(prev => ({ ...prev, [type]: true }));
    };

    const toggleBookmark = () => {
        setReactions(prev => ({ ...prev, bookmark: !prev.bookmark }));
    };

    // JSON-LD structured data for SEO
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.metaDescription,
        "author": { "@type": "Person", "name": post.author },
        "datePublished": post.date,
        "publisher": { "@type": "Organization", "name": "GsTravalio" },
        "keywords": post.keywords?.join(', '),
        "wordCount": wordCount,
        "articleSection": post.category,
    };

    return (
        <div className="blog-post-page">
            <Navbar />

            {/* Reading Progress Bar */}
            <div className="reading-progress-bar" style={{ width: `${readProgress}%` }} />

            {/* JSON-LD Schema */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            {/* Breadcrumbs */}
            <div className="blog-breadcrumbs">
                <div className="container" style={{ fontSize: '0.82rem' }}>
                    <Link to="/">Home</Link>
                    <span className="sep">›</span>
                    <Link to="/blog">Blog</Link>
                    <span className="sep">›</span>
                    <span>{post.category}</span>
                </div>
            </div>

            <div className="container blog-post-layout" ref={articleRef}>
                {/* Main Article */}
                <article>
                    <header className="blog-article-header">
                        <span className="blog-category-badge">{post.category}</span>
                        <h1>{post.title}</h1>

                        <div className="blog-article-meta">
                            <div className="blog-author-info">
                                <div className="blog-author-avatar">{authorInitials}</div>
                                <div>
                                    <div className="blog-author-name">{post.author}</div>
                                    {post.authorRole && <div className="blog-author-role">{post.authorRole}</div>}
                                </div>
                            </div>
                            <div className="blog-meta-item"><Calendar size={14} /> {post.date}</div>
                            <div className="blog-meta-item"><Clock size={14} /> {post.readTime}</div>
                            <div className="blog-meta-item"><Eye size={14} /> {wordCount} words</div>
                        </div>
                    </header>

                    {postImages.length > 0 && (
                        <div className="blog-post-media">
                            <img src={postImages[0]} alt={post.title} className="blog-post-main-image" loading="eager" />
                            {postImages.length > 1 && (
                                <div className="blog-post-gallery-grid">
                                    {postImages.slice(1).map((img, index) => (
                                        <img key={`${img}-${index}`} src={img} alt={`${post.title} ${index + 2}`} className="blog-post-gallery-image" loading="lazy" />
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Article Content */}
                    <div className="blog-article-content">
                        {typeof post.content === 'string' ? (
                            <div dangerouslySetInnerHTML={{ __html: post.content }} />
                        ) : (
                            contentBlocks.map((block, i) => {
                                switch (block.type) {
                                    case 'paragraph':
                                        return <p key={i}>{block.text}</p>;
                                    case 'heading':
                                        return <h2 key={i} id={`section-${i}`}>{block.text}</h2>;
                                    case 'list':
                                        return (
                                            <ul key={i}>
                                                {block.items.map((item, j) => <li key={j}>{item}</li>)}
                                            </ul>
                                        );
                                    case 'tip':
                                        return <div key={i} className="blog-content-tip">{block.text}</div>;
                                    case 'cta':
                                        return (
                                            <div key={i} className="blog-inline-cta">
                                                <p>{block.text}</p>
                                                <Link to={block.link}>
                                                    <Button variant="saffron">{block.buttonText}</Button>
                                                </Link>
                                            </div>
                                        );
                                    default:
                                        return null;
                                }
                            })
                        )}
                    </div>

                    {/* Reactions Bar */}
                    <div className="blog-reactions">
                        <span className="reactions-label">Was this helpful?</span>
                        <div className="reactions-buttons">
                            <button className={`reaction-btn ${reacted.like ? 'active' : ''}`} onClick={() => handleReaction('like')}>
                                <Heart size={18} fill={reacted.like ? 'var(--color-saffron)' : 'none'} />
                                <span>{reactions.like > 0 ? reactions.like : ''} Like</span>
                            </button>
                            <button className={`reaction-btn ${reacted.helpful ? 'active' : ''}`} onClick={() => handleReaction('helpful')}>
                                <ThumbsUp size={18} fill={reacted.helpful ? 'var(--color-saffron)' : 'none'} />
                                <span>{reactions.helpful > 0 ? reactions.helpful : ''} Helpful</span>
                            </button>
                            <button className={`reaction-btn ${reactions.bookmark ? 'active' : ''}`} onClick={toggleBookmark}>
                                <Bookmark size={18} fill={reactions.bookmark ? 'var(--color-saffron)' : 'none'} />
                                <span>{reactions.bookmark ? 'Saved' : 'Save'}</span>
                            </button>
                        </div>
                    </div>

                    {/* Tags / Keywords */}
                    <div className="natural-seo-keywords">
                        <h4>Related topics</h4>
                        <p>
                            Explore more about {post.keywords?.join(', ')} and other related topics in our travel and rental blog.
                        </p>
                    </div>

                    {/* Share */}
                    <div className="blog-share">
                        <span>Share this article:</span>
                        <button className="share-btn" onClick={shareTwitter} aria-label="Share on Twitter"><Twitter size={16} /></button>
                        <button className="share-btn" onClick={shareLinkedIn} aria-label="Share on LinkedIn"><Linkedin size={16} /></button>
                        <button className="share-btn" onClick={shareFacebook} aria-label="Share on Facebook"><Facebook size={16} /></button>
                        <button className={`share-btn ${copySuccess ? 'copied' : ''}`} onClick={copyUrl} aria-label="Copy link">
                            {copySuccess ? '✓' : <Copy size={16} />}
                        </button>
                    </div>

                    {/* Author Box */}
                    <div className="blog-author-box">
                        <div className="blog-author-box-avatar">{authorInitials}</div>
                        <div>
                            <h4>{post.author}</h4>
                            {post.authorRole && <div className="role">{post.authorRole}</div>}
                            <p>Passionate about making vehicle rentals accessible and trustworthy for every Indian. Building GsTravalio to connect customers with verified vendors across 50+ cities.</p>
                        </div>
                    </div>

                    {/* Previous / Next Navigation */}
                    <div className="blog-prev-next">
                        {prevPost ? (
                            <Link to={`/blog/${prevPost.slug}`} className="prev-next-card prev">
                                <ChevronLeft size={20} />
                                <div>
                                    <span className="prev-next-label">Previous Article</span>
                                    <span className="prev-next-title">{prevPost.title}</span>
                                </div>
                            </Link>
                        ) : <div />}
                        {nextPost ? (
                            <Link to={`/blog/${nextPost.slug}`} className="prev-next-card next">
                                <div>
                                    <span className="prev-next-label">Next Article</span>
                                    <span className="prev-next-title">{nextPost.title}</span>
                                </div>
                                <ChevronRight size={20} />
                            </Link>
                        ) : <div />}
                    </div>

                    {/* Related Posts */}
                    {relatedPosts.length > 0 && (
                        <div className="blog-related">
                            <h3>Related <span className="text-saffron">Articles</span></h3>
                            <div className="related-grid">
                                {relatedPosts.map(rp => (
                                    <Link key={rp.id} to={`/blog/${rp.slug}`} className="related-card">
                                        <div className="related-card-img">{rp.emoji}</div>
                                        <div className="related-card-body">
                                            <span className="cat">{rp.category}</span>
                                            <h4>{rp.title}</h4>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </article>

                {/* Sidebar */}
                <aside className="blog-sidebar">
                    {/* Table of Contents */}
                    {headings.length > 2 && (
                        <div className="sidebar-widget">
                            <h3>📑 In This Article</h3>
                            <ul className="sidebar-toc">
                                {headings.map((h, i) => {
                                    const idx = contentBlocks.indexOf(h);
                                    return (
                                        <li key={i}>
                                            <a href={`#section-${idx}`}>{h.text}</a>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    )}

                    {/* Lead Capture CTA */}
                    <div className="sidebar-widget sidebar-cta-widget">
                        <h3>🚗 Free Rental Guide</h3>
                        <p>Get our exclusive guide: "10 Mistakes First-Time Renters Make" — straight to your inbox.</p>
                        <input type="text" placeholder="Your name" />
                        <input type="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                        <Button variant="saffron" className="full-width" onClick={() => showToast('Thank you! The guide will be sent to your inbox shortly.', 'success')}>
                            Download Free Guide
                        </Button>
                    </div>

                    {/* Categories */}
                    <div className="sidebar-widget">
                        <h3>📂 Categories</h3>
                        <div className="sidebar-categories">
                            {Object.entries(catCounts).map(([cat, count]) => (
                                <Link key={cat} to={`/blog?category=${encodeURIComponent(cat)}`} className="sidebar-cat-link">
                                    {cat}
                                    <span className="sidebar-cat-count">{count}</span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Popular Posts */}
                    <div className="sidebar-widget">
                        <h3>🔥 Popular Articles</h3>
                        {recentPosts.map(rp => (
                            <Link key={rp.id} to={`/blog/${rp.slug}`} className="sidebar-post">
                                <div className="sidebar-post-emoji">{rp.emoji}</div>
                                <div>
                                    <div className="sidebar-post-title">{rp.title}</div>
                                    <div className="sidebar-post-date">{rp.date}</div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Quick Links CTA */}
                    <div className="sidebar-widget">
                        <h3>🔗 Quick Links</h3>
                        <div className="sidebar-categories">
                            <Link to="/car-rental" className="sidebar-cat-link">Browse Cars →</Link>
                            <Link to="/chauffeur" className="sidebar-cat-link">Chauffeur Services →</Link>
                            <Link to="/offers" className="sidebar-cat-link">Current Offers →</Link>
                            <Link to="/contact" className="sidebar-cat-link">Contact Us →</Link>
                        </div>
                    </div>
                </aside>
            </div>

            <Footer />
        </div>
    );
};

export default BlogPost;
