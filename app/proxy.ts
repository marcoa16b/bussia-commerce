import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Define your root domain (update this for production)
const rootDomain = process.env.NEXT_PUBLIC_APP_URL?.replace('http://', '') || 'localhost:3000'

function extractSubdomain(request: NextRequest): string | null {
  const url = request.url
  const host = request.headers.get('host') || ''
  const hostname = host.split(':')[0]

  // Local development environment
  if (url.includes('localhost') || url.includes('127.0.0.1')) {
    // Try to extract subdomain from the full URL
    const fullUrlMatch = url.match(/http:\/\/([^.]+)\.localhost/)
    if (fullUrlMatch && fullUrlMatch[1]) {
      return fullUrlMatch[1]
    }

    // Fallback to host header approach
    if (hostname.includes('.localhost')) {
      return hostname.split('.')[0]
    }

    return null
  }

  // Production environment
  const rootDomainFormatted = rootDomain.split(':')[0]

  // Handle preview deployment URLs (tenant---branch-name.vercel.app)
  if (hostname.includes('---') && hostname.endsWith('.vercel.app')) {
    const parts = hostname.split('---')
    return parts.length > 0 ? parts[0] : null
  }

  // Regular subdomain detection
  const isSubdomain =
    hostname !== rootDomainFormatted &&
    hostname !== `www.${rootDomainFormatted}` &&
    hostname.endsWith(`.${rootDomainFormatted}`)

  return isSubdomain ? hostname.replace(`.${rootDomainFormatted}`, '') : null
}

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const subdomain = extractSubdomain(request)

  if (subdomain) {
    // Block access to platform routes from subdomains
    if (pathname.startsWith('/dashboard') || pathname.startsWith('/auth') || pathname.startsWith('/signup') || pathname.startsWith('/login')) {
      return NextResponse.redirect(new URL('/', request.url))
    }

    // For the root path on a subdomain, rewrite to the store page
    if (pathname === '/') {
      return NextResponse.rewrite(new URL(`/store/${subdomain}`, request.url))
    }

    // For other paths on subdomain, rewrite to store with path
    return NextResponse.rewrite(new URL(`/store/${subdomain}${pathname}`, request.url))
  }

  // On the root domain, allow normal access
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all paths except for:
     * 1. /api routes
     * 2. /_next (Next.js internals)
     * 3. all root files inside /public (e.g. /favicon.ico)
     */
    '/((?!api|_next|[\\w-]+\\.\\w+).*)'
  ]
}