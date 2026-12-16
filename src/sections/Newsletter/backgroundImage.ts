import { storageKey } from '@/src/sections/Newsletter/data'
import type { Background } from '@/src/sections/Newsletter/type'

function isBackground(photo: Partial<Background> | null): photo is Background {
  return typeof photo?.url === 'string' && photo.url.startsWith('https://images.unsplash.com/')
}

function readSavedBackground(): Background | null {
  try {
    const photo = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    return isBackground(photo) ? photo : null
  } catch {
    return null
  }
}

function saveBackground(photo: Background) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(photo))
  } catch (error) {
    console.log('배경 이미지 정보를 localStorage에 저장하지 못했습니다.', error)
  }
}

async function fetchBackground(): Promise<Background | null> {
  const response = await fetch('/api/background', { signal: AbortSignal.timeout(8000) })
  if (response.status !== 200) return null

  const photo = await response.json()
  return isBackground(photo) ? photo : null
}

async function preloadImage(url: string) {
  const image = new Image()
  image.src = url
  const timer = setTimeout(() => image.removeAttribute('src'), 8000)
  return image.decode().finally(() => clearTimeout(timer))
}

async function loadBackground(): Promise<Background | null> {
  const saved = readSavedBackground()
  const photo = saved ?? (await fetchBackground())
  if (!photo) return null

  await preloadImage(photo.url)
  if (!saved) saveBackground(photo)
  return photo
}

let pending: Promise<Background | null> | undefined

export function getBackground() {
  if (pending) return pending

  pending = loadBackground()
    .catch(() => null)
    .finally(() => {
      pending = undefined
    })
  return pending
}
