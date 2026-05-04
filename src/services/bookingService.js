import {
    addDoc,
    collection,
    getDoc,
    deleteDoc,
    doc,
    getDocs,
    orderBy,
    query,
    serverTimestamp,
    updateDoc,
} from 'firebase/firestore'
import { db } from '../config/firebase'
import { companyCollectionPath, getDefaultCompanyId, nowTs } from '../lib/saas/dbPaths'
import {
    sendBookingCancelledEmailNotification,
    sendBookingConfirmedEmailNotification,
    sendBookingRequestEmailNotification,
} from './emailNotificationService'

const COLLECTION_NAME = 'bookings'

const normalizeBooking = (id, data) => ({
    id,
    bookingId: data.bookingId || id,
    name: data.name || '',
    phone: data.phone || '',
    email: data.email || '',
    city: data.city || '',
    vehicle: data.vehicle || data.vehicleName || data.vehicle_type || '',
    vehicleId: data.vehicleId || '',
    pickupDate: data.pickupDate || data.pickup_date || '',
    dropDate: data.dropDate || data.drop_date || '',
    pickupTime: data.pickupTime || data.pickup_time || '',
    status: data.status || 'pending',
    grandTotal: data.grandTotal || 0,
    createdAt: data.createdAt || null,
    companyId: data.companyId || getDefaultCompanyId(),
})

/**
 * Booking Service
 * Handles bookings using static data
 */
export const bookingService = {
    async getAll(companyId = getDefaultCompanyId()) {
        const ref = collection(db, companyCollectionPath(companyId, COLLECTION_NAME))
        const snapshot = await getDocs(query(ref, orderBy('createdAt', 'desc')))
        return snapshot.docs.map((item) => normalizeBooking(item.id, item.data()))
    },

    /**
     * Create a new booking
     * @param {Object} booking 
     * @returns {Promise<Object>}
     */
    async create(booking, companyId = getDefaultCompanyId()) {
        const payload = {
            ...booking,
            bookingId: booking.bookingId || `BKN-${nowTs().toString().slice(-6)}`,
            status: booking.status || 'pending',
            companyId,
            createdAt: serverTimestamp(),
        }

        const ref = await addDoc(collection(db, companyCollectionPath(companyId, COLLECTION_NAME)), payload)
        const normalized = normalizeBooking(ref.id, { ...payload, createdAt: nowTs() })

        try {
            await sendBookingRequestEmailNotification(normalized)
        } catch {
            // Booking must still succeed even if notification fails.
        }

        return normalized
    },

    /**
     * Update booking status
     * @param {string} id 
     * @param {string} status 
     * @returns {Promise<Object>}
     */
    async updateStatus(id, status, companyId = getDefaultCompanyId()) {
        const ref = doc(db, companyCollectionPath(companyId, COLLECTION_NAME), id)
        const snapshot = await getDoc(ref)
        const previous = snapshot.exists() ? normalizeBooking(snapshot.id, snapshot.data()) : null

        await updateDoc(ref, { status, updatedAt: serverTimestamp() })

        let emailNotification = { skipped: true }
        const hasPreviousEmail = previous && Boolean(previous.email)

        const shouldSendConfirmation =
            status === 'confirmed' &&
            previous?.status !== 'confirmed' &&
            hasPreviousEmail

        const shouldSendCancellation =
            status === 'cancelled' &&
            previous?.status !== 'cancelled' &&
            hasPreviousEmail

        if (shouldSendConfirmation) {
            try {
                emailNotification = await sendBookingConfirmedEmailNotification({ ...previous, status })
            } catch {
                emailNotification = { skipped: false, failed: true }
            }
        } else if (shouldSendCancellation) {
            try {
                emailNotification = await sendBookingCancelledEmailNotification({ ...previous, status })
            } catch {
                emailNotification = { skipped: false, failed: true }
            }
        }

        return {
            id,
            status,
            emailNotification,
        }
    },

    /**
     * Delete a booking
     * @param {string} id 
     * @returns {Promise<boolean>}
     */
    async delete(id, companyId = getDefaultCompanyId()) {
        const ref = doc(db, companyCollectionPath(companyId, COLLECTION_NAME), id)
        await deleteDoc(ref)
        return true
    }
}
