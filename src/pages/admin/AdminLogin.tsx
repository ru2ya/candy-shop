import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { BsShieldLock, BsEye, BsEyeSlash } from 'react-icons/bs'
import { loginAdmin } from '../../lib/adminAuth'

export function AdminLogin() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (loginAdmin(password)) {
      navigate('/admin/products', { replace: true })
    } else {
      setError(true)
      setPassword('')
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-roast-900 via-roast-800 to-roast-700 px-6">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-3xl border border-white/10 bg-white/5 p-8 shadow-candy backdrop-blur"
      >
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-300 text-3xl text-roast-900 shadow-candy">
          <BsShieldLock />
        </span>
        <h1 className="mt-5 text-center font-display text-2xl font-extrabold text-white">
          Espace administrateur
        </h1>
        <p className="mt-1 text-center text-sm text-white/60">
          Entrez le mot de passe pour gérer la boutique.
        </p>

        <label className="mt-6 block">
          <span className="text-xs font-bold uppercase tracking-wide text-white/70">
            Mot de passe
          </span>
          <div className="relative mt-2">
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError(false)
              }}
              placeholder="••••••••"
              autoFocus
              className="w-full rounded-2xl border-2 border-white/15 bg-white/10 px-4 py-3 pr-12 text-white placeholder-white/30 transition focus:border-amber-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 transition hover:text-white"
            >
              {show ? <BsEyeSlash /> : <BsEye />}
            </button>
          </div>
        </label>

        {error && (
          <p className="mt-3 rounded-xl bg-red-500/15 px-3 py-2 text-sm font-semibold text-red-200">
            Mot de passe incorrect.
          </p>
        )}

        <button
          type="submit"
          className="mt-6 w-full rounded-full bg-gradient-to-r from-amber-400 to-amber-300 py-3.5 font-display text-lg font-bold text-roast-900 shadow-candy transition hover:-translate-y-0.5 active:scale-95"
        >
          Se connecter
        </button>
      </form>
    </main>
  )
}