import './EmptyState.css'

function EmptyState({ title, description, action }) {
  return (
    <div className="empty-state">
      <span className="empty-state__mark" aria-hidden="true">
        —
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  )
}

export default EmptyState
