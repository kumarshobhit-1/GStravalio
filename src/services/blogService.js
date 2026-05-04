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
    where,
} from 'firebase/firestore'
import { db } from '../config/firebase'
import { companyCollectionPath, getDefaultCompanyId, nowTs } from '../lib/saas/dbPaths'

const COLLECTION_NAME = 'blogPosts'

const normalizeBlogPost = (id, data) => ({
    id,
    title: data.title || '',
    slug: data.slug || id,
    image: data.image || (Array.isArray(data.images) && data.images.length > 0 ? data.images[0] : ''),
    images: Array.isArray(data.images)
        ? data.images.filter(Boolean)
        : (data.image ? [data.image] : []),
    content: data.content || '',
    category: data.category || 'General',
    excerpt: data.excerpt || '',
    metaTitle: data.metaTitle || data.title || '',
    metaDescription: data.metaDescription || '',
    author: data.author || 'Admin',
    featured: Boolean(data.featured),
    date: data.date || new Date(data.createdAt?.toMillis?.() || nowTs()).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
    readTime: data.readTime || '3 min read',
    companyId: data.companyId || getDefaultCompanyId(),
    createdAt: data.createdAt || null,
})

export const blogService = {
    async getAll(companyId = getDefaultCompanyId()) {
        const ref = collection(db, companyCollectionPath(companyId, COLLECTION_NAME))
        const snapshot = await getDocs(query(ref, orderBy('createdAt', 'desc')))
        return snapshot.docs.map((item) => normalizeBlogPost(item.id, item.data()))
    },

    async getBySlug(slug, companyId = getDefaultCompanyId()) {
        const ref = collection(db, companyCollectionPath(companyId, COLLECTION_NAME))
        const snapshot = await getDocs(query(ref, where('slug', '==', slug)))
        if (snapshot.empty) return null
        const item = snapshot.docs[0]
        return normalizeBlogPost(item.id, item.data())
    },

    async create(post, companyId = getDefaultCompanyId()) {
        const payload = {
            ...post,
            companyId,
            createdAt: serverTimestamp(),
        }
        const ref = await addDoc(collection(db, companyCollectionPath(companyId, COLLECTION_NAME)), payload)
        return normalizeBlogPost(ref.id, { ...payload, createdAt: { toMillis: () => nowTs() } })
    },

    async update(id, updates, companyId = getDefaultCompanyId()) {
        const ref = doc(db, companyCollectionPath(companyId, COLLECTION_NAME), id)
        await updateDoc(ref, { ...updates, updatedAt: serverTimestamp() })
        return { id, ...updates }
    },

    async delete(id, companyId = getDefaultCompanyId()) {
        const ref = doc(db, companyCollectionPath(companyId, COLLECTION_NAME), id)
        await deleteDoc(ref)
        return true
    },
}
