import React, { useState, useEffect, useRef } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { blogService } from '../services/blogService';
import { blogCategories } from '../data/blogData';
import { useToast } from '../components/common/ToastContext';

const EMPTY_FORM = { title: '', slug: '', image: '', content: '', author: 'Admin', category: 'General', metaTitle: '', metaDescription: '' };
const MAX_BLOG_IMAGE_BYTES = 700 * 1024;
const EMPTY_SIMPLE_CONTENT = { intro: '', body: '', points: '', conclusion: '' };

const escapeHtml = (value = '') =>
    value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const paragraphBlocks = (value = '') =>
    value
        .split(/\n\s*\n/)
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => `<p>${escapeHtml(item).replace(/\n/g, '<br/>')}</p>`)
        .join('');

const listBlock = (value = '') => {
    const items = value
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean);

    if (items.length === 0) return '';
    return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
};

const buildSimpleHtmlContent = (content) => {
    const intro = paragraphBlocks(content.intro);
    const body = paragraphBlocks(content.body);
    const points = listBlock(content.points);
    const conclusion = paragraphBlocks(content.conclusion);

    return `${intro}${body}${points}${conclusion}`.trim();
};

const fileToDataUrl = (file) =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });

const fileToCompressedDataUrl = async (file, maxBytes = MAX_BLOG_IMAGE_BYTES) => {
    const originalDataUrl = await fileToDataUrl(file);

    const image = await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = originalDataUrl;
    });

    const canvas = document.createElement('canvas');
    const maxSide = 1280;
    const ratio = Math.min(1, maxSide / Math.max(image.width, image.height));
    canvas.width = Math.max(1, Math.round(image.width * ratio));
    canvas.height = Math.max(1, Math.round(image.height * ratio));

    const ctx = canvas.getContext('2d');
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

    let quality = 0.85;
    let result = canvas.toDataURL('image/jpeg', quality);
    while (result.length > maxBytes * 1.37 && quality > 0.35) {
        quality -= 0.1;
        result = canvas.toDataURL('image/jpeg', quality);
    }

    if (result.length > maxBytes * 1.37) {
        throw new Error('blog-image-too-large');
    }

    return result;
};

const AdminBlog = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState(EMPTY_FORM);
    const [editorMode, setEditorMode] = useState('simple');
    const [simpleContent, setSimpleContent] = useState(EMPTY_SIMPLE_CONTENT);
    const [imageFiles, setImageFiles] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);
    const fileInputRef = useRef(null);
    const { showToast } = useToast();
    const availableCategories = Array.from(new Set([
        ...blogCategories.filter((item) => item.name !== 'All').map((item) => item.name),
        'General',
        'Other',
        formData.category || 'General',
    ])).filter(Boolean);

    useEffect(() => {
        blogService.getAll()
            .then(setPosts)
            .finally(() => setLoading(false));
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleTitleChange = (e) => {
        const title = e.target.value;
        const slug = title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
        setFormData(prev => ({ ...prev, title, slug: prev.slug || slug, metaTitle: prev.metaTitle || title }));
    };

    const handleEdit = (post) => {
        const existingImages = Array.isArray(post.images) && post.images.length > 0
            ? post.images.filter(Boolean)
            : (post.image ? [post.image] : []);

        setFormData({
            title: post.title,
            slug: post.slug,
            image: existingImages[0] || post.image || '',
            content: post.content || '',
            author: post.author || 'Admin',
            category: post.category || 'General',
            metaTitle: post.metaTitle || post.title || '',
            metaDescription: post.metaDescription || '',
        });
        setEditorMode('advanced');
        setSimpleContent(EMPTY_SIMPLE_CONTENT);
        setImageFiles([]);
        setImagePreviews(existingImages);
        setEditingId(post.id);
        setShowForm(true);
    };

    const openCreateForm = () => {
        setShowForm(true);
        setEditingId(null);
        setFormData(EMPTY_FORM);
        setEditorMode('simple');
        setSimpleContent(EMPTY_SIMPLE_CONTENT);
        setImageFiles([]);
        setImagePreviews([]);
    };

    const handleImageFileChange = (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        setImageFiles(files);
        setImagePreviews(files.map((file) => URL.createObjectURL(file)));
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this blog post?")) {
            await blogService.delete(id);
            setPosts(prev => prev.filter(p => p.id !== id));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const coverFromInput = (formData.image || '').trim();
            const uploadedImages = imageFiles.length > 0
                ? await Promise.all(imageFiles.map((file) => fileToCompressedDataUrl(file)))
                : [];
            const resolvedImages = [coverFromInput, ...uploadedImages].filter(Boolean);
            const resolvedImage = resolvedImages[0] || '';

            if (!resolvedImage) {
                showToast('Please provide at least one image (URL or file).', 'error');
                return;
            }

            const payload = {
                ...formData,
                content: editorMode === 'simple' ? buildSimpleHtmlContent(simpleContent) : formData.content,
                image: resolvedImage,
                images: resolvedImages,
            };

            if (!payload.content || !payload.content.trim()) {
                showToast('Please write blog content before publishing.', 'error');
                return;
            }

            if (editingId !== null) {
                await blogService.update(editingId, payload);
                setPosts(prev => prev.map(p => p.id === editingId ? { ...p, ...payload } : p));
                showToast('Blog post updated successfully!', 'success');
            } else {
                const newPost = await blogService.create(payload);
                setPosts(prev => [newPost, ...prev]);
                showToast('Blog post published successfully!', 'success');
            }
            setShowForm(false);
            setEditingId(null);
            setFormData(EMPTY_FORM);
            setEditorMode('simple');
            setSimpleContent(EMPTY_SIMPLE_CONTENT);
            setImageFiles([]);
            setImagePreviews([]);
        } catch (error) {
            const detail = error?.message || error?.code || 'unknown-error';
            showToast(`Failed to save blog post (${detail}).`, 'error');
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingId(null);
        setFormData(EMPTY_FORM);
        setEditorMode('simple');
        setSimpleContent(EMPTY_SIMPLE_CONTENT);
        setImageFiles([]);
        setImagePreviews([]);
    };

    return (
        <div>
            <div className="admin-header-actions">
                <h2>Blog Manager</h2>
                <button className="admin-btn admin-btn-primary" onClick={openCreateForm}>
                    <Plus size={18} /> New Article
                </button>
            </div>

            {showForm && (
                <div className="admin-card" style={{ marginBottom: '2rem' }}>
                    <h3>{editingId !== null ? 'Edit Post' : 'Create New Post'}</h3>
                    <form className="admin-form" style={{ gridTemplateColumns: '1fr' }} onSubmit={handleSubmit}>
                        <div className="admin-form-group">
                            <label>Post Title</label>
                            <input type="text" name="title" value={formData.title} onChange={handleTitleChange} className="admin-input" placeholder="e.g. Top 10 Places to Visit in Delhi" required />
                        </div>
                        <div className="admin-form-group">
                            <label>URL Slug</label>
                            <input type="text" name="slug" value={formData.slug} onChange={handleInputChange} className="admin-input" placeholder="e.g. top-10-places-delhi" required />
                        </div>
                        <div className="admin-form-group">
                            <label>Cover Image URL (optional)</label>
                            <input type="text" name="image" value={formData.image} onChange={handleInputChange} className="admin-input" placeholder="https://... or /images/blog/..." />
                        </div>
                        <div className="admin-form-group">
                            <label>Choose Blog Images (multiple allowed)</label>
                            <input type="file" accept="image/*" multiple ref={fileInputRef} onChange={handleImageFileChange} className="admin-input" style={{ padding: '0.4rem' }} />
                            {imagePreviews.length > 0 && (
                                <div style={{ marginTop: '0.6rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {imagePreviews.map((img, idx) => (
                                        <img key={`${img}-${idx}`} src={img} alt={`preview-${idx + 1}`} style={{ width: '96px', height: '64px', objectFit: 'cover', borderRadius: '4px' }} />
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="admin-form-group">
                            <label>Category</label>
                            <select name="category" value={formData.category} onChange={handleInputChange} className="admin-input">
                                {availableCategories.map((category) => (
                                    <option key={category} value={category}>{category}</option>
                                ))}
                            </select>
                        </div>
                        <div className="admin-form-group">
                            <label>Meta Title (SEO)</label>
                            <input type="text" name="metaTitle" value={formData.metaTitle} onChange={handleInputChange} className="admin-input" placeholder="SEO title for Google" />
                        </div>
                        <div className="admin-form-group">
                            <label>Meta Description (SEO)</label>
                            <textarea name="metaDescription" value={formData.metaDescription} onChange={handleInputChange} className="admin-input" placeholder="Short description for search results (max 160 chars)" style={{ minHeight: '80px' }} maxLength={160}></textarea>
                        </div>
                        <div className="admin-form-group">
                            <label>Content Editor</label>
                            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                                <button
                                    type="button"
                                    className={`admin-btn ${editorMode === 'simple' ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                                    onClick={() => setEditorMode('simple')}
                                >
                                    Simple Mode
                                </button>
                                <button
                                    type="button"
                                    className={`admin-btn ${editorMode === 'advanced' ? 'admin-btn-primary' : 'admin-btn-outline'}`}
                                    onClick={() => setEditorMode('advanced')}
                                >
                                    Advanced HTML Mode
                                </button>
                            </div>

                            {editorMode === 'simple' ? (
                                <div style={{ display: 'grid', gap: '0.75rem' }}>
                                    <small style={{ color: '#64748b' }}>
                                        Write in plain language. The system will automatically format it into a clean blog layout.
                                    </small>
                                    <textarea
                                        className="admin-input"
                                        value={simpleContent.intro}
                                        onChange={(e) => setSimpleContent((prev) => ({ ...prev, intro: e.target.value }))}
                                        placeholder="Intro paragraph: what is this article about?"
                                        style={{ minHeight: '90px' }}
                                    />
                                    <textarea
                                        className="admin-input"
                                        value={simpleContent.body}
                                        onChange={(e) => setSimpleContent((prev) => ({ ...prev, body: e.target.value }))}
                                        placeholder="Main content: write normally. Leave one blank line to start a new paragraph."
                                        style={{ minHeight: '180px' }}
                                    />
                                    <textarea
                                        className="admin-input"
                                        value={simpleContent.points}
                                        onChange={(e) => setSimpleContent((prev) => ({ ...prev, points: e.target.value }))}
                                        placeholder="Key points (optional): one point per line"
                                        style={{ minHeight: '100px' }}
                                    />
                                    <textarea
                                        className="admin-input"
                                        value={simpleContent.conclusion}
                                        onChange={(e) => setSimpleContent((prev) => ({ ...prev, conclusion: e.target.value }))}
                                        placeholder="Conclusion / final tip (optional)"
                                        style={{ minHeight: '90px' }}
                                    />
                                </div>
                            ) : (
                                <textarea name="content" value={formData.content} onChange={handleInputChange} className="admin-input" placeholder="Write your blog post content in HTML..." style={{ minHeight: '300px' }} required></textarea>
                            )}
                        </div>
                        <div className="admin-form-group" style={{ flexDirection: 'row', gap: '1rem' }}>
                            <button type="submit" className="admin-btn admin-btn-primary" disabled={saving}>
                                {saving ? 'Saving...' : (editingId !== null ? 'Update Post' : 'Publish Post')}
                            </button>
                            <button type="button" className="admin-btn admin-btn-outline" onClick={handleCancel}>Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            {loading ? (
                <p style={{ padding: '1rem', color: '#94a3b8' }}>Loading posts...</p>
            ) : (
                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Article Title</th>
                                <th>Category</th>
                                <th>Author</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {posts.length === 0 && (
                                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>No posts yet. Create the first one!</td></tr>
                            )}
                            {posts.map((post) => (
                                <tr key={post.id}>
                                    <td><img src={post.image || '/images/car-default.jpg'} alt={post.title} style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} /></td>
                                    <td><strong>{post.title}</strong><br /><small style={{ color: '#64748b' }}>/{post.slug}</small></td>
                                    <td>{post.category || '—'}</td>
                                    <td>{post.author}</td>
                                    <td>{post.date}</td>
                                    <td>
                                        <div className="action-icons">
                                            <button className="icon-btn" onClick={() => handleEdit(post)}><Edit size={16} /></button>
                                            <button className="icon-btn" onClick={() => handleDelete(post.id)}><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminBlog;

