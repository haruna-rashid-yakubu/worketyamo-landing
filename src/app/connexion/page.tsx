'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ConnexionPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data.error ?? 'Mot de passe incorrect.')
        return
      }
      router.push('/admin')
      router.refresh()
    } catch {
      setError('Erreur réseau. Réessayez.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--c-navy)',
      padding: '24px',
    }}>
      <div style={{
        background: '#fff',
        width: '100%',
        maxWidth: '400px',
        padding: '48px',
      }}>
        <div style={{ marginBottom: '32px', textAlign: 'center' }}>
          <div style={{ fontSize: '22px', fontWeight: 600, color: 'var(--c-blue-900)', letterSpacing: '-0.4px' }}>
            worketyamo<span style={{ color: 'var(--c-green-bright)' }}>.</span>
          </div>
          <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--c-text-3)', marginTop: '6px' }}>
            Admin
          </div>
        </div>

        <h1 style={{ fontSize: '22px', fontWeight: 600, color: 'var(--c-blue-900)', marginBottom: '8px' }}>
          Connexion
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--c-text-2)', marginBottom: '28px' }}>
          Accès réservé à l&apos;équipe Worketyamo.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{
              display: 'block',
              fontSize: '13px',
              fontWeight: 600,
              color: 'var(--c-blue-900)',
              marginBottom: '8px',
            }}>
              Mot de passe
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              autoFocus
              style={{
                width: '100%',
                height: '48px',
                padding: '0 16px',
                border: '1px solid var(--c-border-strong)',
                fontSize: '15px',
                fontFamily: 'var(--cds-font-sans)',
                outline: 'none',
              }}
            />
          </div>

          {error && (
            <div style={{
              padding: '12px 16px',
              background: '#fff1f1',
              border: '1px solid #ffb3b8',
              color: '#da1e28',
              fontSize: '14px',
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn btn--primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>
      </div>
    </div>
  )
}
