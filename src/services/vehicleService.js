import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    getDoc,
    orderBy,
    query,
    serverTimestamp,
    updateDoc,
} from 'firebase/firestore'
import { getDownloadURL, ref as storageRef, uploadBytes } from 'firebase/storage'
import { db, storage } from '../config/firebase'
import { companyCollectionPath, getDefaultCompanyId, nowTs } from '../lib/saas/dbPaths'

const COLLECTION_NAME = 'vehicles'

const withTimeout = (promise, timeoutMs = 5000) =>
    Promise.race([
        promise,
        new Promise((_, reject) => {
            setTimeout(() => reject(new Error('upload-timeout')), timeoutMs)
        }),
    ])

const getCompanyCollectionRef = (companyId) => collection(db, companyCollectionPath(companyId, COLLECTION_NAME))
const getLegacyCollectionRef = () => collection(db, COLLECTION_NAME)

const getVehicleDocRef = (id, companyId) => doc(db, companyCollectionPath(companyId, COLLECTION_NAME), id)
const getLegacyVehicleDocRef = (id) => doc(db, COLLECTION_NAME, id)

const fetchVehiclesFromRef = async (ref) => {
    const snapshot = await getDocs(query(ref, orderBy('createdAt', 'desc')))
    return snapshot.docs.map((item) => normalizeVehicle(item.id, item.data()))
}

const normalizeVehicle = (id, data) => ({
    id,
    name: data.name || '',
    type: data.type || 'car',
    category: (data.type || 'car').toLowerCase(),
    city: data.city || '',
    price: Number(data.price) || 0,
    image: data.image || (data.images && data.images[0]) || '',
    images: data.images || (data.image ? [data.image] : []),
    vendor: data.vendor || '',
    vendorId: data.vendorId || '',
    status: data.status || 'active',
    fuel: data.fuel || 'Petrol',
    seats: Number(data.seats) || 4,
    transmission: data.transmission || 'Manual',
    rating: Number(data.rating) || 4.5,
    reviews: Number(data.reviews) || 0,
    badge: data.badge || 'verified',
    popular: Boolean(data.popular),
    features: data.features || [],
    mileage: data.mileage || '',
    engine: data.engine || '',
    companyId: data.companyId || getDefaultCompanyId(),
})

export const vehicleService = {
    async getAll(companyId = getDefaultCompanyId()) {
        try {
            const companyRows = await fetchVehiclesFromRef(getCompanyCollectionRef(companyId))
            if (companyRows.length > 0) return companyRows

            // If scoped collection is empty, fallback to legacy collection for compatibility.
            return fetchVehiclesFromRef(getLegacyCollectionRef())
        } catch {
            return fetchVehiclesFromRef(getLegacyCollectionRef())
        }
    },

    async getById(id, companyId = getDefaultCompanyId()) {
        try {
            const snapshot = await getDoc(getVehicleDocRef(id, companyId))
            if (snapshot.exists()) {
                return normalizeVehicle(snapshot.id, snapshot.data())
            }
        } catch {
            // fallback below
        }

        const legacySnapshot = await getDoc(getLegacyVehicleDocRef(id))
        if (!legacySnapshot.exists()) return null
        return normalizeVehicle(legacySnapshot.id, legacySnapshot.data())
    },

    async getByType(type, companyId = getDefaultCompanyId()) {
        const rows = await this.getAll(companyId)
        const target = (type || '').toLowerCase()
        return rows.filter((row) => {
            const rowType = (row.type || row.category || '').toLowerCase()
            return rowType === target
        })
    },

    async uploadImage(file, companyId = getDefaultCompanyId()) {
        const path = `companies/${companyId}/vehicles/${nowTs()}_${file.name}`
        const ref = storageRef(storage, path)
        await withTimeout(uploadBytes(ref, file))
        return getDownloadURL(ref)
    },

    async create(vehicle, companyId = getDefaultCompanyId()) {
        const payload = {
            ...vehicle,
            companyId,
            createdAt: serverTimestamp(),
        }
        try {
            const ref = await addDoc(getCompanyCollectionRef(companyId), payload)
            return normalizeVehicle(ref.id, { ...payload, createdAt: nowTs() })
        } catch {
            const ref = await addDoc(getLegacyCollectionRef(), payload)
            return normalizeVehicle(ref.id, { ...payload, createdAt: nowTs() })
        }
    },

    async update(id, updates, companyId = getDefaultCompanyId()) {
        try {
            await updateDoc(getVehicleDocRef(id, companyId), { ...updates, updatedAt: serverTimestamp() })
        } catch {
            await updateDoc(getLegacyVehicleDocRef(id), { ...updates, updatedAt: serverTimestamp() })
        }
        return { id, ...updates }
    },

    async delete(id, companyId = getDefaultCompanyId()) {
        try {
            await deleteDoc(getVehicleDocRef(id, companyId))
        } catch {
            await deleteDoc(getLegacyVehicleDocRef(id))
        }
        return true
    },
}
