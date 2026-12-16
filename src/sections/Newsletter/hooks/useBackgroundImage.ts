import { useEffect, useState } from 'react'
import { getBackground } from '@/src/sections/Newsletter/backgroundImage'
import type { Background } from '@/src/sections/Newsletter/type'

export function useBackgroundImage() {
  const [photo, setPhoto] = useState<Background | null>()

  useEffect(() => {
    let active = true

    async function load() {
      const result = await getBackground()
      if (!active) return
      setPhoto(result)
      if (result) window.removeEventListener('online', load)
    }

    window.addEventListener('online', load)
    void load()
    return () => {
      active = false
      window.removeEventListener('online', load)
    }
  }, [])

  return { photo, loading: photo === undefined }
}
