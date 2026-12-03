import { useEffect, useState } from 'react'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'

const REGISTERED_TENANTS_KEY = 'bhaus.registeredTenants'

function App() {
  // Keep tenant accounts saved in this browser available after refresh.
  const [accounts, setAccounts] = useState(() => {
    const savedAccounts = localStorage.getItem(REGISTERED_TENANTS_KEY)
    return savedAccounts ? JSON.parse(savedAccounts) : []
  })
  // Switch between the only two pages in this front-end.
  const [authScreen, setAuthScreen] = useState('login')
  // Show form feedback without navigating to an unbuilt dashboard.
  const [notice, setNotice] = useState('')

  // Update the browser tab title to match the visible form.
  useEffect(() => {
    document.title =
      authScreen === 'register' ? 'Create account | BHAUS' : 'Sign in | BHAUS'
  }, [authScreen])

  function showAuthScreen(screen) {
    setNotice('')
    setAuthScreen(screen)
  }

  function showRegistrationSuccess() {
    setNotice('Your account was created. You can sign in now.')
    setAuthScreen('login')
  }

  function registerTenant(tenantDetails, password) {
    const normalizedEmail = tenantDetails.email.trim().toLowerCase()
    const emailAlreadyUsed = accounts.some(
      (account) => account.tenant.email.toLowerCase() === normalizedEmail,
    )

    if (emailAlreadyUsed) {
      return { success: false, error: 'An account already uses this email.' }
    }

    const nextTenant = {
      tenantID: `TEN-${String(accounts.length + 1).padStart(3, '0')}`,
      fullName: tenantDetails.fullName.trim(),
      email: normalizedEmail,
      contactNumber: tenantDetails.contactNumber.trim(),
    }
    const nextAccounts = [
      ...accounts,
      { tenant: nextTenant, password },
    ]

    try {
      localStorage.setItem(
        REGISTERED_TENANTS_KEY,
        JSON.stringify(nextAccounts),
      )
    } catch (error) {
      console.error('Unable to save the tenant account in this browser.', error)
      return {
        success: false,
        error: 'This browser could not save the account. Check storage settings and try again.',
      }
    }

    setAccounts(nextAccounts)
    return { success: true }
  }

  function loginTenant(email, password) {
    const normalizedEmail = email.trim().toLowerCase()
    const account = accounts.find(
      (item) =>
        item.tenant.email.toLowerCase() === normalizedEmail &&
        item.password === password,
    )

    return Boolean(account)
  }

  if (authScreen === 'register') {
    return (
      <Register
        onSwitch={showAuthScreen}
        onRegister={registerTenant}
        onRegistered={showRegistrationSuccess}
      />
    )
  }

  return (
    <Login
      onSwitch={showAuthScreen}
      onLogin={loginTenant}
      notice={notice}
      setNotice={setNotice}
    />
  )
}

export default App
