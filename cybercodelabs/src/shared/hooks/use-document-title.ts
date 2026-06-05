import { useEffect } from 'react'

const APP_NAME = import.meta.env.VITE_APP_NAME ?? 'Cybercode Labs'

export function useDocumentTitle(pageTitle: string) {
  useEffect(() => {
    document.title = `${APP_NAME} - ${pageTitle}`
  }, [pageTitle])
}
