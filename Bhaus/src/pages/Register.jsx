import { useEffect, useRef, useState } from 'react'
import Button from '../components/ui/Button.jsx'
import FormField from '../components/ui/FormField.jsx'
import ThemeToggle from '../components/ui/ThemeToggle.jsx'
import './AuthPages.css'

function Register({
  onSwitch,
  onRegister,
  onRegistered,
  theme,
  onToggleTheme,
}) {
  // Keep each registration input controlled by React state.
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    contactNumber: '',
    password: '',
    confirmPassword: '',
  })
  // Store field validation messages next to the form.
  const [errors, setErrors] = useState({})
  // Focus the first field when the tenant registration page opens.
  const fullNameInputRef = useRef(null)

  // Move keyboard focus to the first field when this page appears.
  useEffect(() => {
    fullNameInputRef.current?.focus()
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: '', form: '' })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Enter your full name.'
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!form.contactNumber.trim()) {
      nextErrors.contactNumber = 'Enter your contact number.'
    } else if (!/^\+?[\d\s()-]{7,20}$/.test(form.contactNumber.trim())) {
      nextErrors.contactNumber = 'Enter a valid contact number.'
    }
    if (form.password.length < 8) {
      nextErrors.password = 'Use a password with at least 8 characters.'
    }
    if (!form.confirmPassword) {
      nextErrors.confirmPassword = 'Confirm your password.'
    } else if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'The passwords do not match.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const result = onRegister(
      {
        fullName: form.fullName,
        email: form.email,
        contactNumber: form.contactNumber,
      },
      form.password,
    )

    if (!result.success) {
      setErrors({ form: result.error })
      return
    }

    onRegistered()
  }

  return (
    <main className="login-screen">
      <section className="login-card register-card" aria-labelledby="register-title">
        <div className="auth-card__topbar">
          <div className="brand-mark" aria-hidden="true">
            B
          </div>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
        <p className="eyebrow">BHAUS · TENANT REGISTRATION</p>
        <h1 id="register-title">Make yourself at home.</h1>
        <p className="login-card__intro">
          Create a tenant account to get started.
        </p>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <FormField
            id="fullName"
            label="Full name"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            error={errors.fullName}
            inputRef={fullNameInputRef}
            autoComplete="name"
          />
          <FormField
            id="register-email"
            label="Email address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            autoComplete="email"
          />
          <FormField
            id="contactNumber"
            label="Contact number"
            name="contactNumber"
            type="tel"
            value={form.contactNumber}
            onChange={handleChange}
            error={errors.contactNumber}
            autoComplete="tel"
          />
          <FormField
            id="register-password"
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            autoComplete="new-password"
            minLength={8}
          />
          <FormField
            id="confirmPassword"
            label="Confirm password"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            autoComplete="new-password"
          />
          {errors.form && (
            <p className="login-form__error" role="alert">
              {errors.form}
            </p>
          )}
          <Button type="submit">Create tenant account</Button>
        </form>

        <p className="auth-switch">
          Already registered?{' '}
          <button type="button" onClick={() => onSwitch('login')}>
            Sign in
          </button>
        </p>
        <aside className="account-note">
          Your account is stored in this browser only. Do not use a password
          you use elsewhere.
        </aside>
      </section>
    </main>
  )
}

export default Register
