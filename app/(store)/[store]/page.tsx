import { getTenantBySubdomain } from '@/lib/tenant'

interface StorePageProps {
  params: Promise<{ store: string }>;
}

export default async function StorePage({ params }: StorePageProps) {
  const { store } = await params;

  // Fetch tenant info
  const tenant = await getTenantBySubdomain(store)

  if (!tenant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Store Not Found</h1>
          <p className="text-gray-600">The store "{store}" does not exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Welcome to {tenant.store_name}
          </h1>
          <p className="text-gray-600 mb-6">
            Browse our products and place your orders.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Placeholder products - will be replaced with real data */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900">Sample Product 1</h3>
              <p className="text-gray-600">$29.99</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900">Sample Product 2</h3>
              <p className="text-gray-600">$49.99</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900">Sample Product 3</h3>
              <p className="text-gray-600">$19.99</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}