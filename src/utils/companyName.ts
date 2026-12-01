import { COMPANY_NAME } from '../constants/constants'

const STORAGE_KEY = 'lastCompanyName'

/**
 * The company name a new invoice starts with: whatever was last typed into
 * one in this browser, so a renamed business does not have to retype it on
 * every invoice, or COMPANY_NAME before anything has been typed.
 */
export const defaultCompanyName = (): string => {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? COMPANY_NAME
  } catch {
    return COMPANY_NAME
  }
}

/** Remembers a typed company name as the default for the next new invoice. */
export const rememberCompanyName = (name: string) => {
  try {
    localStorage.setItem(STORAGE_KEY, name)
  } catch {
    // Storage blocked: the invoice still keeps its own name.
  }
}
