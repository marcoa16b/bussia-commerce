import { createClient } from "@/lib/supabase/server";
import { IconOctagonPlus } from "@tabler/icons-react";
import Link from "next/link";
import { NextRequest, NextResponse } from "next/server";
import CreateStore from "./create-store";

export default async function Dashboard(request: NextRequest) {
    const supabase = await createClient()
    
    const { data: session } = await supabase.auth.getSession()
    
    if (!session) {
        return NextResponse.redirect(new URL('/auth/sign-in', request.url))
    }

    const { data } = await supabase.from('tenant').select('*').eq('owner_id', session?.session?.user.id)

    console.log(data)
    
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Dashboard
          </h1>
          <p className="text-gray-600 mb-6">
            Bienvenido a tu dashboard. Aquí puedes gestionar tus tiendas.
          </p>
          {data?.length && data?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
              {data.map((tenant) => (
                <Link href={`/dashboard/${tenant.subdomain}`} key={tenant.id} className="rounded-lg shadow-sm p-6 flex flex-col items-center justify-center gap-2 bg-green-50">
                  <h3 className="font-semibold text-gray-900 text-2xl">{tenant.subdomain}</h3>
                  <p className="text-gray-600">Gestiona tu tienda</p>
                </Link>
              ))}
              <CreateStore />
            </div>
          ) : (
            <p className="text-gray-600">You have no stores.</p>
          )}
        </div>
      </div>
    </div>
  );
}