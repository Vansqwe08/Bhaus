import './Toast.css'

function Toast({ message, type = 'success' }) {
  if (!message) {
    return null
  }

  return (
    <div className={`toast toast--${type}`} role="status" aria-live="polite">
      <span className="toast__dot" aria-hidden="true" />
      {message}
    </div>
  )
}

export default Toast
