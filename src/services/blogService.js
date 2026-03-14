import { initialPosts } from '../data/blogData'

/**
 * Blog Service
 * Handles blog posts using static data
 */
export const blogService = {
    /**
     * Get all blog posts
     * @returns {Promise<Array>}
     */
    async getAll() {
        return initialPosts;
    },

    /**
     * Create a new blog post
     * @param {Object} post 
     * @returns {Promise<Object>}
     */
    async create(post) {
        return {
            ...post,
            id: Date.now().toString(),
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
        };
    },

    /**
     * Update a blog post
     * @param {string|number} id 
     * @param {Object} updates 
     * @returns {Promise<Object>}
     */
    async update(id, updates) {
        return { id, ...updates };
    },

    /**
     * Delete a blog post
     * @param {string|number} id 
     * @returns {Promise<boolean>}
     */
    async delete(id) {
        return true;
    }
}
