const defaultVendors = [
    { id: 1, name: 'Delhi Car Rentals', phone: '+91 9876543210', city: 'Delhi', status: 'active' },
    { id: 2, name: 'Mumbai Riders', phone: '+91 8765432109', city: 'Mumbai', status: 'active' },
    { id: 3, name: 'Goa Bikes Co', phone: '+91 7654321098', city: 'Goa', status: 'pending' },
]

/**
 * Vendor Service
 * Handles vendor data using static data
 */
export const vendorService = {
    /**
     * Get all vendors
     * @returns {Promise<Array>}
     */
    async getAll() {
        return defaultVendors;
    },

    /**
     * Create a new vendor
     * @param {Object} vendor 
     * @returns {Promise<Object>}
     */
    async create(vendor) {
        return { ...vendor, id: Date.now().toString() };
    },

    /**
     * Update vendor details
     * @param {string|number} id 
     * @param {Object} updates 
     * @returns {Promise<Object>}
     */
    async update(id, updates) {
        return { id, ...updates };
    },

    /**
     * Delete a vendor
     * @param {string|number} id 
     * @returns {Promise<boolean>}
     */
    async delete(id) {
        return true;
    }
}
