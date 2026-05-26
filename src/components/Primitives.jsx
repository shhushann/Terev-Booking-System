import { Search, SlidersHorizontal } from "lucide-react";

export function SearchBar({ placeholder, value, onChange }) {
  return (
    <label className="search-bar">
      <Search size={18} />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}

export function FilterButton({ onClick, compact = false }) {
  return (
    <button
      type="button"
      className={`filter-button ${compact ? "filter-button--compact" : ""}`}
      onClick={onClick}
      aria-label="Open filters"
    >
      <SlidersHorizontal size={compact ? 18 : 21} />
    </button>
  );
}

export function FilterChip({ label, active = false, onClick }) {
  return (
    <button
      type="button"
      className={`filter-chip ${active ? "is-active" : ""}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export function PrimaryButton({
  children,
  onClick,
  type = "button",
  tone = "burgundy",
  className = "",
  disabled = false,
}) {
  return (
    <button
      type={type}
      className={`primary-button primary-button--${tone} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, onClick, className = "" }) {
  return (
    <button
      type="button"
      className={`secondary-button ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function InfoBadge({ icon, label, value }) {
  return (
    <div className="info-badge">
      <span className="info-badge__icon">{icon}</span>
      <span className="info-badge__value">{value}</span>
      <span className="info-badge__label">{label}</span>
    </div>
  );
}
