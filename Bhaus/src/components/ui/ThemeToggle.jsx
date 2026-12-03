import './ThemeToggle.css'

function ThemeToggle({ theme, onToggle }) {
  const isDarkMode = theme === 'dark'

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDarkMode}
    >
      <span className="theme-toggle__icon" aria-hidden="true">
        {isDarkMode ? '☀' : '☾'}
      </span>
      <span>{isDarkMode ? 'Light mode' : 'Dark mode'}</span>
    </button>
  )
}

export default ThemeToggle
