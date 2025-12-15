"use client"
import React, { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

function SignUp() {
  const [step, setStep] = useState<'form' | 'otp'>('form')
  const [email, setEmail] = useState('')
  const [subdomain, setSubdomain] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [resendDisabled, setResendDisabled] = useState(false)
  const supabase = createClient()

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Check if subdomain is available (you might need to implement this)
      // For now, assume it's available

      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          data: {
            subdomain
          }
        }
      })

      if (error) throw error

      setStep('otp')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: 'email'
      })

      console.log(data)

      if (error) throw error

      const res = await supabase.from('tenant').insert({
        subdomain: subdomain,
        owner_id: data?.user?.id,
      })

      if (res.error) throw res.error

      // Redirect to dashboard or store creation
      window.location.href = '/dashboard'
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleResendOtp = async () => {
    setResendDisabled(true)
    setError('')

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          data: {
            subdomain
          }
        }
      })

      if (error) throw error

      // Re-enable resend after 30 seconds
      setTimeout(() => setResendDisabled(false), 30000)
    } catch (err: any) {
      setError(err.message)
      setResendDisabled(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Crear tu tienda</h1>
          <p className="text-gray-600">Regístrate y comienza a vender en línea</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {step === 'form' ? (
          <form onSubmit={handleSendOtp} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Correo electrónico
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="tu@email.com"
                required
              />
            </div>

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
              <p className="text-xs text-gray-500 mt-1">
                Solo letras minúsculas, números y guiones
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              {loading ? 'Enviando...' : 'Enviar código de verificación'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-6">
            <div className="text-center">
              <p className="text-gray-600 mb-4">
                Hemos enviado un código de verificación a <strong>{email}</strong>
              </p>
            </div>

            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">
                Código de verificación
              </label>
              <input
                type="text"
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 8))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-center text-2xl tracking-widest"
                placeholder="000000"
                maxLength={8}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading || otp.length !== 8}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              {loading ? 'Verificando...' : 'Verificar código'}
            </button>

            <div className="text-center">
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={resendDisabled}
                className="text-blue-600 hover:text-blue-800 disabled:text-gray-400 text-sm font-medium"
              >
                {resendDisabled ? 'Reenviar en 30s' : 'Reenviar código'}
              </button>
            </div>
          </form>
        )}

        {step === 'otp' && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setStep('form')}
              className="text-gray-600 hover:text-gray-800 text-sm"
            >
              ← Cambiar correo o subdominio
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default SignUp