import { vehicleData as initialVehicles } from '../data/vehicleData'

/**
 * Vehicle Service
 * Handles vehicle data using static data
 */
export const vehicleService = {
    /**
     * Get all vehicles
     * @returns {Promise<Array>}
     */
    async getAll() {
        return initialVehicles;
    },

    /**
     * Create a new vehicle
     * @param {Object} vehicle 
     * @returns {Promise<Object>}
     */
    async create(vehicle) {
        return { ...vehicle, id: Date.now().toString() };
    },

    /**
     * Update an existing vehicle
     * @param {string} id 
     * @param {Object} updates 
     * @returns {Promise<Object>}
     */
    async update(id, updates) {
        return { id, ...updates };
    },

    /**
     * Delete a vehicle
     * @param {string} id 
     * @returns {Promise<boolean>}
     */
    async delete(id) {
        return true;
    }
}
