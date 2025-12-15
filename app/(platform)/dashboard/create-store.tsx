"use client"
import { IconOctagonPlus } from "@tabler/icons-react"
import { useState } from "react"

function CreateStore() {
    const [open, setOpen] = useState(false)
    const [subdomain, setSubdomain] = useState('')

    const handleCreateStore = async (e: React.FormEvent) => {
        e.preventDefault()
        setOpen(false)
        setSubdomain('')
    }
  return (
    <div className="w-full flex items-center justify-center gap-2">
        <button onClick={() => setOpen(true)} className="w-full rounded-lg shadow-sm p-6 flex flex-col items-center justify-center gap-2 bg-white cursor-pointer">
            <IconOctagonPlus size={32} />
            <h3 className="font-semibold text-gray-900">Crear nueva tienda</h3>
        </button>
        {open && (
            <div onClick={() => setOpen(false)} className="fixed inset-0 bg-black/10 backdrop-blur-sm flex items-center justify-center z-50">
                <div onClick={(e) => e.stopPropagation()} className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-lg font-semibold mb-4">Crear nueva tienda</h2>
                    <form onSubmit={handleCreateStore}>
                        <div>
                            <label htmlFor="subdomain" className="block text-sm font-medium text-gray-700 mb-2">
                                Subdominio de tu tienda
                            </label>
                            <div className="flex">
                                <input
                                type="text"
                                id="subdomain"
                                value={subdomain}
                                onChange={(e) => setSubdomain(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                                className="flex-1 w-full px-4 py-3 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                placeholder="mitienda"
                                required
                                />
                                <span className="inline-flex items-center px-3 py-3 border border-l-0 border-gray-300 bg-gray-50 text-gray-500 rounded-r-lg">
                                .bussia.space
                                </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1 mb-2">
                                Solo letras minúsculas, números y guiones
                            </p>
                        </div>
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                        >
                            Create Store
                        </button>
                    </form>
                </div>
            </div>
        )}
    </div>
  )
}

export default CreateStore