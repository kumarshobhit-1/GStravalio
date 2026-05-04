import {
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

const COLLECTION_NAME = 'leads'

const normalizeLead = (id, data) => ({
    id,
    name: data.name || data.full_name || '',
    email: data.email || '',
    phone: data.phone || data.phone_number || '',
    city: data.city || '',
    subject: data.subject || '',
    message: data.message || '',
    source: data.source || 'contacts',
    status: data.status || 'new',
    createdAt: data.createdAt || null,
    companyId: data.companyId || getDefaultCompanyId(),
})

export const leadService = {
    async getAll(companyId = getDefaultCompanyId()) {
        const ref = collection(db, companyCollectionPath(companyId, COLLECTION_NAME))
        const snapshot = await getDocs(query(ref, orderBy('createdAt', 'desc')))
        return snapshot.docs.map((item) => normalizeLead(item.id, item.data()))
    },

    async updateStatus(id, status, companyId = getDefaultCompanyId()) {
        const ref = doc(db, companyCollectionPath(companyId, COLLECTION_NAME), id)
        await updateDoc(ref, { status, updatedAt: serverTimestamp() })
        return { id, status }
    },

    async delete(id, companyId = getDefaultCompanyId()) {
        const ref = doc(db, companyCollectionPath(companyId, COLLECTION_NAME), id)
        await deleteDoc(ref)
        return true
    },
}