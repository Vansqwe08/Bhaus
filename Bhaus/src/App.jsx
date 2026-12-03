import { useEffect, useState } from 'react'
import AppShell from './components/layout/AppShell.jsx'
import Dashboard from './pages/tenant/Dashboard.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'

const REGISTERED_TENANTS_KEY = 'bhaus.registeredTenants'
const THEME_STORAGE_KEY = 'bhaus.theme'

function readStoredAccounts() {
  const savedAccounts = localStorage.getItem(REGISTERED_TENANTS_KEY)
  return savedAccounts ? JSON.parse(savedAccounts) : []
}

function readSavedTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme
  }

  return window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function App() {
  // Keep tenant accounts saved in this browser available after refresh.
  const [accounts, setAccounts] = useState(readStoredAccounts)
  // Keep the signed-in tenant in state while they view the dashboard.
  const [currentUser, setCurrentUser] = useState(null)
  // Switch between registration, login, and the dashboard without a router.
  const [authScreen, setAuthScreen] = useState('login')
  // Show short success feedback after registration or sign-in.
  const [toast, setToast] = useState({ message: '', type: 'success' })
  // Use the saved theme, falling back to the device's color preference.
  const [theme, setTheme] = useState(readSavedTheme)

  // Keep the browser tab title aligned with the visible page.
  useEffect(() => {
    document.title = currentUser
      ? 'Dashboard | BHAUS'
      : authScreen === 'register'
        ? 'Create account | BHAUS'
        : 'Sign in | BHAUS'
  }, [authScreen, currentUser])

  // Apply the selected theme and preserve it for the next visit.
  useEffect(() => {
    document.documentElement.dataset.theme = theme

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch (error) {
      console.error('Unable to save the theme preference in this browser.', error)
    }
  }, [theme])

  // Dismiss dashboard feedback after a short delay and clear the timer on changes.
  useEffect(() => {
    if (!toast.message) {
      return undefined
    }

    const timerId = window.setTimeout(() => {
      setToast({ message: '', type: 'success' })
    }, 3500)

    return () => window.clearTimeout(timerId)
  }, [toast.message])

  function showAuthScreen(screen) {
    setToast({ message: '', type: 'success' })
    setAuthScreen(screen)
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
    const nextAccounts = [...accounts, { tenant: nextTenant, password }]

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

  function showRegistrationSuccess() {
    setToast({
      message: 'Your account was created. You can sign in now.',
      type: 'success',
    })
    setAuthScreen('login')
  }

  function loginTenant(email, password) {
    const normalizedEmail = email.trim().toLowerCase()
    const account = accounts.find(
      (item) =>
        item.tenant.email.toLowerCase() === normalizedEmail &&
        item.password === password,
    )

    if (!account) {
      return false
    }

    setCurrentUser(account.tenant)
    setAuthScreen('dashboard')
    setToast({ message: 'Signed in successfully.', type: 'success' })
    return true
  }

  function logout() {
    setCurrentUser(null)
    setAuthScreen('login')
    setToast({ message: '', type: 'success' })
  }

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  if (authScreen === 'register') {
    return (
      <Register
        onSwitch={showAuthScreen}
        onRegister={registerTenant}
        onRegistered={showRegistrationSuccess}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    )
  }

  if (!currentUser) {
    return (
      <Login
        onSwitch={showAuthScreen}
        onLogin={loginTenant}
        notice={toast.message}
        theme={theme}
        onToggleTheme={toggleTheme}
        setNotice={(message) =>
          setToast({ message, type: message ? 'success' : 'error' })
        }
      />
    )
  }

  return (
    <AppShell
      tenant={currentUser}
      onLogout={logout}
      toast={toast}
      theme={theme}
      onToggleTheme={toggleTheme}
    >
      <Dashboard tenant={currentUser} />
    </AppShell>
  )
}

export default App
