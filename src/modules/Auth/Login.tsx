import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { fakeLogin } from '../../services/auth'
import { loginStart, loginSuccess, loginFailure, selectAuthError, selectAuthStatus } from '../../store/authSlice'
import './login.css'

export default function Login() {
  const dispatch = useDispatch()
  const { t, i18n } = useTranslation()
  const status = useSelector(selectAuthStatus)
  const error = useSelector(selectAuthError)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const loading = status === 'loading'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    dispatch(loginStart())
    try {
      const res = await fakeLogin({ username, password })
      localStorage.setItem('token', res.token)
      localStorage.setItem('user', JSON.stringify(res.user))
      dispatch(loginSuccess(res))
    } catch (err) {
      dispatch(loginFailure(t('login.errorMessage')))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br py-12 px-4" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4" style={{ backgroundImage: 'linear-gradient(135deg, var(--primary-600), var(--primary-700))', boxShadow: '0 10px 20px rgba(0,0,0,0.12)' }}>
            <svg className="w-8 h-8" fill="none" stroke="white" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Ashby Recruit</h1>
          <p className="text-neutral-600 text-lg">{t('login.title')}</p>
        </div>

        <div className="card p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label htmlFor="username" className="form-label">{t('login.employeeNumber')}</label>
                <input id="username" name="username" type="text" required className="form-input" placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)} />
              </div>
              <div>
                <label htmlFor="password" className="form-label">{t('login.password')}</label>
                <input id="password" name="password" type="password" required className="form-input" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </div>

            {error && (
              <div className="rounded-lg p-3" style={{ background: '#fee2e2', border: '1px solid #fecaca' }}>
                <p className="text-sm" style={{ color: 'var(--error-700)' }}>{error}</p>
              </div>
            )}

            <button type="submit" disabled={loading} className="btn btn-primary w-full btn-lg">
              {loading ? (
                <>
                  <svg className="animate-spin" style={{ width: 20, height: 20, marginRight: 8 }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                t('login.signInButton')
              )}
            </button>
          </form>
        </div>

        <div className="mt-8 text-center">
          <button className="btn btn-outline" onClick={() => i18n.changeLanguage(i18n.language === 'zh' ? 'en' : 'zh')}>{i18n.language === 'zh' ? '中文' : 'English'}</button>
        </div>
      </div>
    </div>
  )
}