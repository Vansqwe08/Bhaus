import './FormField.css'

function FormField({
  id,
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  inputRef,
  autoComplete,
  minLength,
}) {
  return (
    <div className="form-field">
      <label className="form-field__label" htmlFor={id}>
        {label}
      </label>
      <input
        ref={inputRef}
        className={`form-field__input${error ? ' form-field__input--error' : ''}`}
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        minLength={minLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p className="form-field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
