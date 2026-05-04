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

const COLLECTION_NAME = 'cities'

const getCompanyCollectionRef = (companyId) => collection(db, companyCollectionPath(companyId, COLLECTION_NAME))
const getLegacyCollectionRef = () => collection(db, COLLECTION_NAME)

const getCityDocRef = (id, companyId) => doc(db, companyCollectionPath(companyId, COLLECTION_NAME), id)
const getLegacyCityDocRef = (id) => doc(db, COLLECTION_NAME, id)

const normalizeCity = (id, data) => ({
    id,
    name: data.name || '',
    slug: data.slug || '',
    title: data.title || '',
    description: data.description || '',
    status: data.status || 'active',
    companyId: data.companyId || getDefaultCompanyId(),
    createdAt: data.createdAt || null,
})

const fetchCitiesFromRef = async (ref) => {
    const snapshot = await getDocs(query(ref, orderBy('createdAt', 'desc')))
    return snapshot.docs.map((item) => normalizeCity(item.id, item.data()))
}

export const cityService = {
    async getAll(companyId = getDefaultCompanyId()) {
        try {
            const companyRows = await fetchCitiesFromRef(getCompanyCollectionRef(companyId))
            if (companyRows.length > 0) return companyRows
            return fetchCitiesFromRef(getLegacyCollectionRef())
        } catch {
            return fetchCitiesFromRef(getLegacyCollectionRef())
        }
    },

    async create(city, companyId = getDefaultCompanyId()) {
        const payload = {
            ...city,
            companyId,
            status: city.status || 'active',
            createdAt: serverTimestamp(),
        }
        try {
            const ref = await addDoc(getCompanyCollectionRef(companyId), payload)
            return normalizeCity(ref.id, payload)
        } catch {
            const ref = await addDoc(getLegacyCollectionRef(), payload)
            return normalizeCity(ref.id, payload)
        }
    },

    async update(id, updates, companyId = getDefaultCompanyId()) {
        try {
            await updateDoc(getCityDocRef(id, companyId), { ...updates, updatedAt: serverTimestamp() })
        } catch {
            await updateDoc(getLegacyCityDocRef(id), { ...updates, updatedAt: serverTimestamp() })
        }
        return { id, ...updates }
    },

    async delete(id, companyId = getDefaultCompanyId()) {
        try {
            await deleteDoc(getCityDocRef(id, companyId))
        } catch {
            await deleteDoc(getLegacyCityDocRef(id))
        }
        return true
    },
}
