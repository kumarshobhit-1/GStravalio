import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    orderBy,
    query,
    serverTimestamp,
    updateDoc,
} from 'firebase/firestore'
import { db } from '../config/firebase'
import { companyCollectionPath, getDefaultCompanyId } from '../lib/saas/dbPaths'

const COLLECTION_NAME = 'vendorRequests'
const VENDORS_COLLECTION_NAME = 'vendors'

const normalizeVendorRequest = (id, data) => ({
    id,
    name: data.name || data.businessName || '',
    phone: data.phone || '',
    city: data.city || '',
    vehicleType: data.vehicleType || '',
    message: data.message || '',
    status: data.status || 'new',
    createdAt: data.createdAt || null,
    companyId: data.companyId || getDefaultCompanyId(),
})

const normalizeVendor = (id, data) => ({
    id,
    name: data.name || data.businessName || '',
    phone: data.phone || '',
    city: data.city || '',
    status: data.status || 'active',
    email: data.email || '',
    createdAt: data.createdAt || null,
    companyId: data.companyId || getDefaultCompanyId(),
})

/**
 * Vendor Service
 * Handles vendor data using static data
 */
export const vendorService = {
    // Vendor requests (from Become Vendor / Leads)
    async getAll(companyId = getDefaultCompanyId()) {
        const ref = collection(db, companyCollectionPath(companyId, COLLECTION_NAME))
        const snapshot = await getDocs(query(ref, orderBy('createdAt', 'desc')))
        return snapshot.docs.map((item) => normalizeVendorRequest(item.id, item.data()))
    },

    /**
     * Create a new vendor
     * @param {Object} vendor 
     * @returns {Promise<Object>}
     */
    async create(vendor, companyId = getDefaultCompanyId()) {
        const payload = {
            ...vendor,
            companyId,
            status: vendor.status || 'new',
            createdAt: serverTimestamp(),
        }
        const ref = await addDoc(collection(db, companyCollectionPath(companyId, COLLECTION_NAME)), payload)
        return normalizeVendorRequest(ref.id, payload)
    },

    /**
     * Update vendor details
     * @param {string|number} id 
     * @param {Object} updates 
     * @returns {Promise<Object>}
     */
    async update(id, updates, companyId = getDefaultCompanyId()) {
        const ref = doc(db, companyCollectionPath(companyId, COLLECTION_NAME), id)
        await updateDoc(ref, { ...updates, updatedAt: serverTimestamp() })
        return { id, ...updates }
    },

    /**
     * Delete a vendor
     * @param {string|number} id 
     * @returns {Promise<boolean>}
     */
    async delete(id, companyId = getDefaultCompanyId()) {
        const ref = doc(db, companyCollectionPath(companyId, COLLECTION_NAME), id)
        await deleteDoc(ref)
        return true
    },

    // Vendor master list (used in Admin Vendors and related vehicle assignment)
    async getVendors(companyId = getDefaultCompanyId()) {
        const ref = collection(db, companyCollectionPath(companyId, VENDORS_COLLECTION_NAME))
        const snapshot = await getDocs(query(ref, orderBy('createdAt', 'desc')))
        return snapshot.docs.map((item) => normalizeVendor(item.id, item.data()))
    },

    async createVendor(vendor, companyId = getDefaultCompanyId()) {
        const payload = {
            ...vendor,
            companyId,
            status: vendor.status || 'active',
            createdAt: serverTimestamp(),
        }
        const ref = await addDoc(collection(db, companyCollectionPath(companyId, VENDORS_COLLECTION_NAME)), payload)
        return normalizeVendor(ref.id, payload)
    },

    async updateVendor(id, updates, companyId = getDefaultCompanyId()) {
        const ref = doc(db, companyCollectionPath(companyId, VENDORS_COLLECTION_NAME), id)
        await updateDoc(ref, { ...updates, updatedAt: serverTimestamp() })
        return { id, ...updates }
    },

    async deleteVendor(id, companyId = getDefaultCompanyId()) {
        const ref = doc(db, companyCollectionPath(companyId, VENDORS_COLLECTION_NAME), id)
        await deleteDoc(ref)
        return true
    },

    /**
     * Confirm a vendor lead: copies lead data into the vendors master collection
     * and marks the lead as 'confirmed'.
     */
    async confirmLead(leadId, leadData, companyId = getDefaultCompanyId()) {
        const vendorPayload = {
            name: leadData.businessName || leadData.name || '',
            phone: leadData.phone || '',
            email: leadData.email || '',
            city: leadData.city || '',
            vehicleType: leadData.vehicleType || '',
            status: 'active',
            source: 'lead',
            sourceLeadId: leadId,
        }
        const newVendor = await this.createVendor(vendorPayload, companyId)
        await this.update(leadId, { status: 'confirmed', vendorId: newVendor.id }, companyId)
        return newVendor
    },

    /**
     * Reject a vendor lead: sets status to 'rejected'.
     */
    async rejectLead(leadId, companyId = getDefaultCompanyId()) {
        return this.update(leadId, { status: 'rejected' }, companyId)
    },
}
