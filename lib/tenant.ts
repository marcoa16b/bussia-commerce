import { createClient } from './supabase/server'

export async function getTenantBySubdomain(subdomain: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('tenants')
    .select('id, store_name, subdomain')
    .eq('subdomain', subdomain)
    .single()

  if (error) {
    console.error('Error fetching tenant:', error)
    return null
  }

  return data
}

export async function getCurrentTenant(request: Request) {
  const url = new URL(request.url)
  const hostname = request.headers.get('host') || ''

  // Extract subdomain
  const subdomain = hostname.split('.')[0]

  if (!subdomain || subdomain === 'www') {
    return null
  }

  return await getTenantBySubdomain(subdomain)
}