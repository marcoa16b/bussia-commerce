import Link from 'next/link'
import React from 'react'

function Navbar() {
  return (
    <div className='flex items-center justify-between py-3 border-b border-gray-200 section'>
        <div>
            <p className='font-bold text-xl leading-4'>Bussia Commerce</p>
            <p className='text-xs text-gray-500'>Multi-Tenant eCommerce</p>
        </div>
        <div>
            <div className="dropdown dropdown-end">
                <div tabIndex={0} role="button" className="avatar avatar-placeholder cursor-pointer">
                    <div className="bg-neutral text-neutral-content w-8 rounded-full">
                        <span className="text-xs">M</span>
                    </div>
                </div>
                <ul tabIndex={-1} className="dropdown-content menu bg-white rounded-box z-1 w-52 p-2 shadow-sm mt-1">
                    <li className='hover:bg-gray-100 rounded'><Link href='/dashboard/account'>Cuenta</Link></li>
                    <li className='hover:bg-gray-100 rounded'><Link href='/dashboard/subscription'>Subscripción</Link></li>
                    <hr className='my-2 border-gray-200' />
                    <li className='hover:bg-gray-100 rounded'><button className='w-full'>Salir</button></li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Navbar