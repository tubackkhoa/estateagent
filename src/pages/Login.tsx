import { useState, type FormEvent } from 'react'
import { api, type User } from '../api'
import { IcProperty } from '../icons'

export default function Login({ onSignedIn }: { onSignedIn: (u: User) => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true); setError('')
    try { onSignedIn((await api.login(username, password)).user) } catch (err) { setError((err as Error).message); setBusy(false) }
  }

  return (
    <main className="login">
      <form className="login-card" onSubmit={submit}>
        <div className="login-brand"><IcProperty size={30} /><h1>Estate Agent demo</h1></div>
        <p>Sign in with username <b>demo</b> and password <b>demo</b>.</p>
        <label htmlFor="u">Username</label>
        <input id="u" autoComplete="username" autoCapitalize="none" autoFocus required value={username} onChange={(e) => setUsername(e.target.value)} />
        <label htmlFor="p">Password</label>
        <input id="p" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <div className="login-err" role="alert">{error}</div>
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <small>A shared demo: anyone can see and change what you enter, so don’t use real personal details. Not affiliated with Reapit.</small>
      </form>
    </main>
  )
}
