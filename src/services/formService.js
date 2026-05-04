import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../config/firebase'
import { companyCollectionPath, getDefaultCompanyId } from '../lib/saas/dbPaths'
import { sendContactLeadEmailNotification } from './emailNotificationService'

const COLLECTION_MAP = {
    bookings: 'bookings',
    vendors: 'vendorRequests',
    contacts: 'leads',
}

const normalizeBookingPayload = (data) => ({
    ...data,
    bookingId: data.bookingId || `BKN-${Date.now().toString().slice(-6)}`,
    name: data.name || data.full_name || '',
    phone: data.phone || data.phone_number || '',
    email: data.email || '',
    city: data.city || '',
    vehicle: data.vehicle || data.vehicleName || data.vehicle_type || '',
    pickupDate: data.pickupDate || data.pickup_date || '',
    dropDate: data.dropDate || data.drop_date || '',
    status: data.status || 'pending',
})

const normalizeVendorPayload = (data) => ({
    ...data,
    businessName: data.businessName || data.name || '',
    name: data.name || data.contactPerson || data.businessName || '',
    phone: data.phone || '',
    email: data.email || '',
    city: data.city || '',
    status: data.status || 'new',
})

const normalizeContactPayload = (data) => ({
    ...data,
    name: data.name || data.full_name || '',
    phone: data.phone || data.phone_number || '',
    email: data.email || '',
    status: data.status || 'new',
})

export async function submitForm(sheetName, data, companyId = getDefaultCompanyId()) {
    const collectionName = COLLECTION_MAP[sheetName] || 'leads'
    let normalizedData = data

    if (sheetName === 'bookings') {
        normalizedData = normalizeBookingPayload(data)
    } else if (sheetName === 'vendors') {
        normalizedData = normalizeVendorPayload(data)
    } else if (sheetName === 'contacts') {
        normalizedData = normalizeContactPayload(data)
    }

    const payload = {
        ...normalizedData,
        source: sheetName,
        companyId,
        createdAt: serverTimestamp(),
    }
    await addDoc(collection(db, companyCollectionPath(companyId, collectionName)), payload)

    if (sheetName === 'contacts') {
        try {
            await sendContactLeadEmailNotification(payload)
        } catch {
            // Contact form should still succeed even if email notification fails.
        }
    }

    return {
        success: true,
        message: 'Your submission has been received! We will get back to you shortly.',
    }
}

export async function getEnquiries(companyId = getDefaultCompanyId()) {
    const { getDocs, query, orderBy } = await import('firebase/firestore')
    const snapshot = await getDocs(query(collection(db, companyCollectionPath(companyId, 'leads')), orderBy('createdAt', 'desc')))
    return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))
}

