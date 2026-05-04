const DEFAULT_COMPANY_ID = import.meta.env.VITE_DEFAULT_COMPANY_ID || 'gstravalio'

export const getDefaultCompanyId = () => DEFAULT_COMPANY_ID

export const companyCollectionPath = (companyId, collectionName) => {
  const resolvedCompanyId = companyId || DEFAULT_COMPANY_ID
  if (!resolvedCompanyId) {
    throw new Error('companyId is required')
  }
  return `companies/${resolvedCompanyId}/${collectionName}`
}

export const nowTs = () => Date.now()
