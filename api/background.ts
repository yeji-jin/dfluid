const endpoint = 'https://api.unsplash.com/photos/random?query=aerial%20coast&orientation=landscape'
const headers = { 'Cache-Control': 'no-store' }

async function getBackgroundImage() {
  const key = process.env.UNSPLASH_ACCESS_KEY
  if (!key || key === 'your_unsplash_access_key') {
    return new Response(null, { status: 204, headers })
  }

  try {
    const response = await fetch(endpoint, {
      headers: { Authorization: `Client-ID ${key}`, 'Accept-Version': 'v1' },
      signal: AbortSignal.timeout(6000),
    })
    if (!response.ok) return new Response(null, { status: 502, headers })

    const { urls } = await response.json()
    return Response.json({ url: urls.regular }, { headers })
  } catch {
    return new Response(null, { status: 502, headers })
  }
}

export { getBackgroundImage as GET }
