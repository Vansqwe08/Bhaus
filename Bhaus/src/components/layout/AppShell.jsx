import Button from '../ui/Button.jsx'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import Toast from '../ui/Toast.jsx'
import './AppShell.css'

function AppShell({ tenant, onLogout, toast, theme, onToggleTheme, children }) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <a className="app-header__brand" href="#dashboard">
          <span className="brand-mark" aria-hidden="true">
            B
          </span>
          <span>
            <strong>BHAUS</strong>
            <small>Tenant portal</small>
          </span>
        </a>
        <div className="app-header__account">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <div className="profile-avatar" aria-hidden="true">
            {tenant.fullName.charAt(0).toUpperCase()}
          </div>
          <div className="app-header__account-name">
            <strong>{tenant.fullName}</strong>
            <span>Tenant</span>
          </div>
          <Button variant="secondary" onClick={onLogout}>
            Sign out
          </Button>
        </div>
      </header>

      <main className="app-main" id="dashboard">
        <div className="app-main__content">{children}</div>
      </main>

      <Toast message={toast.message} type={toast.type} />
    </div>
  )
}

export default AppShell
