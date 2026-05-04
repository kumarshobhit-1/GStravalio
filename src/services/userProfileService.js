import {
    collection,
    deleteDoc,
    doc,
    getDocs,
    query,
    where,
} from 'firebase/firestore'
import { db } from '../config/firebase'
import { companyCollectionPath, getDefaultCompanyId } from '../lib/saas/dbPaths'

const COLLECTION_NAME = 'userProfiles'

const normalizeProfile = (id, data) => ({
    id,
    name: data.name || '',
    email: data.email || '',
    welcomeEmailProcessed: Boolean(data.welcomeEmailProcessed),
    welcomeEmailSent: Boolean(data.welcomeEmailSent),
    welcomeEmailSentAt: data.welcomeEmailSentAt || null,
    welcomeEmailProcessedAt: data.welcomeEmailProcessedAt || null,
    lastLoginAt: data.lastLoginAt || null,
    createdAt: data.createdAt || null,
})

const normalizeWelcomeLog = (id, data) => ({
    id,
    name: data.name || '',
    email: data.email || '',
    welcomeEmailProcessed: Boolean(data.welcomeEmailProcessed || data.type === 'welcome-email-report'),
    welcomeEmailSent: Boolean(data.welcomeEmailSent),
    welcomeEmailSentAt: data.welcomeEmailSentAt || null,
    welcomeEmailProcessedAt: data.welcomeEmailProcessedAt || null,
    lastLoginAt: data.lastLoginAt || null,
    createdAt: data.createdAt || null,
})

const toMs = (value) => value?.toMillis?.() || (value ? new Date(value).getTime() : 0)

const sortByRecentActivity = (rows) => rows.sort((a, b) => {
    const aTime = toMs(a.lastLoginAt) || toMs(a.welcomeEmailProcessedAt) || toMs(a.createdAt)
    const bTime = toMs(b.lastLoginAt) || toMs(b.welcomeEmailProcessedAt) || toMs(b.createdAt)
    return bTime - aTime
})

const fetchFromCollection = async (collectionPath) => {
    try {
        const ref = collection(db, collectionPath)
        const snapshot = await getDocs(ref)
        return snapshot.docs.map((item) => normalizeProfile(item.id, item.data()))
    } catch {
        return []
    }
}

const fetchWelcomeLogsFromLeads = async (collectionPath) => {
    try {
        const ref = collection(db, collectionPath)
        const snapshot = await getDocs(query(ref, where('source', '==', 'welcome-email-report')))
        return snapshot.docs.map((item) => normalizeWelcomeLog(item.id, item.data()))
    } catch {
        return []
    }
}

const mergeProfiles = (rows) => {
    const byId = new Map()

    rows.forEach((row) => {
        const key = row.id || row.email
        if (!key) return

        const existing = byId.get(key)
        if (!existing) {
            byId.set(key, row)
            return
        }

        const existingTime = toMs(existing.lastLoginAt) || toMs(existing.welcomeEmailProcessedAt) || toMs(existing.createdAt)
        const currentTime = toMs(row.lastLoginAt) || toMs(row.welcomeEmailProcessedAt) || toMs(row.createdAt)
        if (currentTime >= existingTime) {
            byId.set(key, row)
        }
    })

    return Array.from(byId.values())
}

export const userProfileService = {
    async getAll(companyId = getDefaultCompanyId()) {
        const scopedPath = companyCollectionPath(companyId, COLLECTION_NAME)
        const scopedLeadsPath = companyCollectionPath(companyId, 'leads')

        const [scopedRows, legacyRows, scopedLeadRows, legacyLeadRows] = await Promise.all([
            fetchFromCollection(scopedPath),
            fetchFromCollection(COLLECTION_NAME),
            fetchWelcomeLogsFromLeads(scopedLeadsPath),
            fetchWelcomeLogsFromLeads('leads'),
        ])

        return sortByRecentActivity(mergeProfiles([
            ...scopedRows,
            ...legacyRows,
            ...scopedLeadRows,
            ...legacyLeadRows,
        ]))
    },

    async getWelcomeEmailReport(limit = 10, companyId = getDefaultCompanyId()) {
        const rows = await this.getAll(companyId)
        return rows
            .filter((row) => row.welcomeEmailProcessed || row.welcomeEmailSent)
            .slice(0, limit)
    },

    async clearWelcomeEmailReportLogs(companyId = getDefaultCompanyId()) {
        const scopedLeadsPath = companyCollectionPath(companyId, 'leads')
        const targets = [
            collection(db, scopedLeadsPath),
            collection(db, 'leads'),
        ]

        const deleteOps = []

        for (const target of targets) {
            try {
                const snapshot = await getDocs(query(target, where('source', '==', 'welcome-email-report')))
                snapshot.docs.forEach((item) => {
                    deleteOps.push(deleteDoc(doc(db, target.path, item.id)))
                })
            } catch {
                // Ignore inaccessible collections so clear still works where allowed.
            }
        }

        await Promise.all(deleteOps)
        return { deleted: deleteOps.length }
    },
}
