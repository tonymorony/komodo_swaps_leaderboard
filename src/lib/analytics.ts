export type TrafficSource = {
  medium?: string
  source?: string
  campaign?: string
  content?: string
  term?: string
}

function parseSearchParams(): Record<string, string> {
  if (typeof window === 'undefined') return {}
  const params = new URLSearchParams(window.location.search)
  const obj: Record<string, string> = {}
  params.forEach((v, k) => { obj[k] = v })
  return obj
}

export function getTrafficSource(): TrafficSource {
  const p = parseSearchParams()
  return {
    medium: p.utm_medium || p.medium,
    source: p.utm_source || p.source,
    campaign: p.utm_campaign || p.campaign,
    content: p.utm_content || p.content,
    term: p.utm_term || p.term,
  }
}

let amplitudeLoaded = false

export async function initAnalytics(apiKey?: string) {
  if (!apiKey || amplitudeLoaded) return
  const { init } = await import('@amplitude/analytics-browser')
  init(apiKey)
  amplitudeLoaded = true
}

export async function track(event: string, props?: Record<string, unknown>) {
  if (!amplitudeLoaded) return
  const { track } = await import('@amplitude/analytics-browser')
  track(event, props)
}


