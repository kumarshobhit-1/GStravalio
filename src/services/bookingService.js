const defaultBookings = [
    { id: 'BKN-1004', name: 'Rahul Sharma', phone: '+91 9123456780', vehicle: 'Hyundai Creta', city: 'Delhi', date: 'Oct 24, 2026', status: 'pending' },
    { id: 'BKN-1005', name: 'Ananya Gupta', phone: '+91 8123456789', vehicle: 'Royal Enfield', city: 'Goa', date: 'Oct 25, 2026', status: 'confirmed' },
    { id: 'BKN-1006', name: 'Vikram Singh', phone: '+91 7123456788', vehicle: 'Thar 4x4', city: 'Jaipur', date: 'Oct 21, 2026', status: 'cancelled' },
    { id: 'BKN-1007', name: 'Priya Patel', phone: '+91 9988776655', vehicle: 'Toyota Innova (Chauffeur)', city: 'Mumbai', date: 'Oct 20, 2026', status: 'confirmed' },
]

/**
 * Booking Service
 * Handles bookings using static data
 */
export const bookingService = {
    /**
     * Get all bookings
     * @returns {Promise<Array>}
     */
    async getAll() {
        return defaultBookings;
    },

    /**
     * Create a new booking
     * @param {Object} booking 
     * @returns {Promise<Object>}
     */
    async create(booking) {
        return { ...booking, id: `BKN-${Date.now().toString().slice(-4)}`, status: 'pending' };
    },

    /**
     * Update booking status
     * @param {string} id 
     * @param {string} status 
     * @returns {Promise<Object>}
     */
    async updateStatus(id, status) {
        return { id, status };
    },

    /**
     * Delete a booking
     * @param {string} id 
     * @returns {Promise<boolean>}
     */
    async delete(id) {
        return true;
    }
}
