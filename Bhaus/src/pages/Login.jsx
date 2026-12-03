import { useEffect, useRef, useState } from 'react'
import Button from '../components/ui/Button.jsx'
import FormField from '../components/ui/FormField.jsx'
import ThemeToggle from '../components/ui/ThemeToggle.jsx'
import './AuthPages.css'

function Login({ onSwitch, onLogin, notice, setNotice, theme, onToggleTheme }) {
  // Keep the login form fields controlled by React state.
  const [form, setForm] = useState({
    email: '',
    password: '',
  })
  // Track field errors and a general sign-in error separately.
  const [errors, setErrors] = useState({})
  // Keep a reference to the email input so it can receive focus on page load.
  const emailInputRef = useRef(null)

  // Focus the first text field when the login screen appears.
  useEffect(() => {
    emailInputRef.current?.focus()
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: '', credentials: '' })
    setNotice('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    if (!form.email.trim()) {
      nextErrors.email = 'Enter your email address.'
    }
    if (!form.password) {
      nextErrors.password = 'Enter your password.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const didLogin = onLogin(form.email, form.password)
    if (!didLogin) {
      setErrors({ credentials: 'The email or password is incorrect.' })
      return
    }

    setErrors({})
  }

  return (
    <main className="login-screen">
      <section className="login-card" aria-labelledby="login-title">
        <div className="auth-card__topbar">
          <div className="brand-mark" aria-hidden="true">
            B
          </div>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
        <p className="eyebrow">BHAUS · BOARDING HOUSE ADMIN</p>
        <h1 id="login-title">Welcome home.</h1>
        <p className="login-card__intro">
          Sign in to manage your boarding house experience.
        </p>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <FormField
            id="email"
            label="Email address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            inputRef={emailInputRef}
            autoComplete="username"
          />
          <FormField
            id="password"
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            autoComplete="current-password"
          />
          {errors.credentials && (
            <p className="login-form__error" role="alert">
              {errors.credentials}
            </p>
          )}
          {notice && (
            <p className="login-form__success" role="status">
              {notice}
            </p>
          )}
          <Button type="submit">Sign in</Button>
        </form>

        <p className="auth-switch">
          New to BHAUS?{' '}
          <button type="button" onClick={() => onSwitch('register')}>
            Create an account
          </button>
        </p>

        <aside className="account-note">
          Accounts are stored in this browser only. Do not use a password you
          use elsewhere.
        </aside>
      </section>
    </main>
  )
}

export default Login
