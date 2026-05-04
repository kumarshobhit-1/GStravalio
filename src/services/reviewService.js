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
import { companyCollectionPath, getDefaultCompanyId, nowTs } from '../lib/saas/dbPaths'

const COLLECTION_NAME = 'reviews'

const getCompanyCollectionRef = (companyId) => collection(db, companyCollectionPath(companyId, COLLECTION_NAME))
const getLegacyCollectionRef = () => collection(db, COLLECTION_NAME)
const getReviewDocRef = (id, companyId) => doc(db, companyCollectionPath(companyId, COLLECTION_NAME), id)
const getLegacyReviewDocRef = (id) => doc(db, COLLECTION_NAME, id)

const normalizeStatus = (status) => {
    if (status === 'approved') {
        return 'confirmed'
    }
    return status || 'pending'
}

const normalizeReview = (id, data) => ({
    id,
    name: data.name || '',
    email: data.email || data.userEmail || '',
    place: data.place || data.city || '',
    city: data.city || data.place || '',
    rating: Number(data.rating) || 5,
    message: data.message || data.comment || '',
    comment: data.comment || data.message || '',
    status: normalizeStatus(data.status),
    photoURL: data.photoURL || data.profilePhoto || '',
    userId: data.userId || '',
    companyId: data.companyId || getDefaultCompanyId(),
    createdAt: data.createdAt || null,
    updatedAt: data.updatedAt || null,
})

const fetchReviewsFromRef = async (ref) => {
    const snapshot = await getDocs(query(ref, orderBy('createdAt', 'desc')))
    return snapshot.docs.map((item) => normalizeReview(item.id, item.data()))
}

export const reviewService = {
    async getAll(companyId = getDefaultCompanyId()) {
        try {
            const companyRows = await fetchReviewsFromRef(getCompanyCollectionRef(companyId))
            if (companyRows.length > 0) {
                return companyRows
            }
            return fetchReviewsFromRef(getLegacyCollectionRef())
        } catch {
            return fetchReviewsFromRef(getLegacyCollectionRef())
        }
    },

    async getByStatus(status, companyId = getDefaultCompanyId()) {
        const rows = await this.getAll(companyId)
        const normalizedStatus = normalizeStatus(status)
        return rows.filter((item) => item.status === normalizedStatus)
    },

    async getApproved(companyId = getDefaultCompanyId()) {
        return this.getByStatus('confirmed', companyId)
    },

    async create(review, companyId = getDefaultCompanyId()) {
        const payload = {
            ...review,
            place: review.place || review.city || '',
            city: review.city || review.place || '',
            message: review.message || review.comment || '',
            comment: review.comment || review.message || '',
            companyId,
            status: review.status || 'pending',
            createdAt: serverTimestamp(),
        }

        try {
            const ref = await addDoc(getCompanyCollectionRef(companyId), payload)
            return normalizeReview(ref.id, { ...payload, createdAt: nowTs() })
        } catch {
            const ref = await addDoc(getLegacyCollectionRef(), payload)
            return normalizeReview(ref.id, { ...payload, createdAt: nowTs() })
        }
    },

    async update(id, updates, companyId = getDefaultCompanyId()) {
        const payload = {
            ...updates,
            updatedAt: serverTimestamp(),
        }

        try {
            await updateDoc(getReviewDocRef(id, companyId), payload)
        } catch {
            await updateDoc(getLegacyReviewDocRef(id), payload)
        }

        return { id, ...updates }
    },

    async delete(id, companyId = getDefaultCompanyId()) {
        try {
            await deleteDoc(getReviewDocRef(id, companyId))
        } catch {
            await deleteDoc(getLegacyReviewDocRef(id))
        }
        return true
    },

    async confirm(id, companyId = getDefaultCompanyId()) {
        return this.update(id, { status: 'confirmed' }, companyId)
    },

    async reject(id, companyId = getDefaultCompanyId()) {
        return this.update(id, { status: 'rejected' }, companyId)
    },
}

export const submitReview = (data, companyId = getDefaultCompanyId()) => reviewService.create(data, companyId)
export const getReviews = (status = null, companyId = getDefaultCompanyId()) => {
    if (status) {
        return reviewService.getByStatus(status, companyId)
    }
    return reviewService.getAll(companyId)
}
