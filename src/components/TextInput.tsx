type TextInputProps = {
  label?: string
  type?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  showClear?: boolean
}

export default function TextInput({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  showClear = true,
}: TextInputProps) {
  return (
    <div className="text-input">
      {label && <label className="text-input__label">{label}</label>}
      <div className="text-input__row">
        <input
          className="text-input__field"
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
        {showClear && value && (
          <button
            type="button"
            className="text-input__clear"
            onClick={() => onChange('')}
            aria-label="Clear input"
          >
            ×
          </button>
        )}
      </div>
    </div>
  )
}
