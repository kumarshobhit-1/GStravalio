import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { initialPosts } from '../data/blogData';

const AdminBlog = () => {
    const [posts, setPosts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        title: '', slug: '', image: '', content: '', author: 'Admin'
    });

    useEffect(() => {
        setPosts(initialPosts);
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleEdit = (post) => {
        setFormData({
            title: post.title,
            slug: post.slug,
            image: post.image,
            content: post.content || '',
            author: post.author || 'Admin'
        });
        setEditingId(post.id);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this blog post?")) {
            setPosts(prev => prev.filter(p => p.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId !== null) {
            setPosts(prev => prev.map(p => p.id === editingId ? { ...p, ...formData } : p));
        } else {
            const newPost = {
                ...formData,
                id: Date.now(),
                date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
                readTime: '5 min read'
            };
            setPosts(prev => [newPost, ...prev]);
        }

        setShowForm(false);
        setEditingId(null);
        setFormData({ title: '', slug: '', image: '', content: '', author: 'Admin' });
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingId(null);
        setFormData({ title: '', slug: '', image: '', content: '', author: 'Admin' });
    };

    return (
        <div>
            <div className="admin-header-actions">
                <h2>Blog Manager</h2>
                <button className="admin-btn admin-btn-primary" onClick={() => { setShowForm(true); setEditingId(null); }}>
                    <Plus size={18} /> New Article
                </button>
            </div>

            {showForm && (
                <div className="admin-card" style={{ marginBottom: '2rem' }}>
                    <h3>{editingId !== null ? 'Edit Post' : 'Create New Post'}</h3>
                    <form className="admin-form" style={{ gridTemplateColumns: '1fr' }} onSubmit={handleSubmit}>
                        <div className="admin-form-group">
                            <label>Post Title</label>
                            <input type="text" name="title" value={formData.title} onChange={handleInputChange} className="admin-input" placeholder="e.g. Top 10 Places to Visit in Delhi" required />
                        </div>
                        <div className="admin-form-group">
                            <label>URL Slug</label>
                            <input type="text" name="slug" value={formData.slug} onChange={handleInputChange} className="admin-input" placeholder="e.g. top-10-places-delhi" required />
                        </div>
                        <div className="admin-form-group">
                            <label>Cover Image URL</label>
                            <input type="text" name="image" value={formData.image} onChange={handleInputChange} className="admin-input" placeholder="/images/blog/..." required />
                        </div>
                        <div className="admin-form-group">
                            <label>Content (Markdown or HTML)</label>
                            <textarea name="content" value={formData.content} onChange={handleInputChange} className="admin-input" placeholder="Write your blog post content here..." style={{ minHeight: '300px' }} required></textarea>
                        </div>
                        <div className="admin-form-group" style={{ flexDirection: 'row', gap: '1rem' }}>
                            <button type="submit" className="admin-btn admin-btn-primary">
                                {editingId !== null ? 'Update Post' : 'Publish Post'}
                            </button>
                            <button type="button" className="admin-btn admin-btn-outline" onClick={handleCancel}>Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="admin-table-wrapper">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Article Title</th>
                            <th>Author</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {posts.map((post) => (
                            <tr key={post.id}>
                                <td><img src={post.image} alt={post.title} style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} /></td>
                                <td><strong>{post.title}</strong><br /><small style={{ color: '#64748b' }}>/{post.slug}</small></td>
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
        </div>
    );
};

export default AdminBlog;
