import React from 'react'

async function Page({
  params
}: {
  params: Promise<{ subdomain: string }>;
}) {
    const {subdomain} = await params

  return (
    <div className='section py-5'>
        <h1 className='text-2xl font-bold'>Store: {subdomain}</h1>
    </div>
  )
}

export default Page