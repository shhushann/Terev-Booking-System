import {
  Bell,
  Calendar,
  Heart,
  Home,
  Menu,
  User,
  Utensils,
} from "lucide-react";

export function PhoneFrame({ children }) {
  return (
    <div className="phone-frame" aria-label="Terev web app">
      <div className="phone-screen">
        <div className="status-bar" aria-hidden="true">
          <span>9:41</span>
          <span className="dynamic-island" />
          <span className="status-icons">⌁ ▰</span>
        </div>
        <div className="screen-body">{children}</div>
        <div className="home-indicator" aria-hidden="true" />
      </div>
    </div>
  );
}

export function AppShell({ children, bottomNav, className = "", padded = true }) {
  return (
    <div
      className={`app-shell ${padded ? "app-shell--padded" : ""} ${className}`}
    >
      <div className="app-shell__content">{children}</div>
      {bottomNav}
    </div>
  );
}

export function LogoMark({ size = "medium", quiet = false }) {
  return (
    <span
      className={`logo-mark logo-mark--${size} ${quiet ? "logo-mark--quiet" : ""}`}
      aria-hidden="true"
    />
  );
}

export function WebNavbar({
  active = "home",
  onNavigate,
  onRequest,
  onDashboard,
}) {
  const links = [
    ["home", "Home"],
    ["venues", "Venues"],
    ["how", "How it works"],
    ["bookings", "My Requests"],
    ["favorites", "Favorites"],
  ];

  return (
    <nav className="web-navbar" aria-label="Terev desktop navigation">
      <button
        type="button"
        className="web-navbar__brand"
        onClick={() => onNavigate?.("home")}
      >
        <LogoMark size="tiny" quiet />
        <span>
          <strong>Terev</strong>
          <small>Your table in Yerevan</small>
        </span>
      </button>

      <div className="web-navbar__links">
        {links.map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={active === id || (id === "bookings" && active === "requestDetails") ? "is-active" : ""}
            onClick={() => onNavigate?.(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="web-navbar__actions">
        <button type="button" className="web-navbar__ghost" onClick={onDashboard}>
          Restaurant Dashboard
        </button>
        <button type="button" className="web-navbar__cta" onClick={onRequest}>
          Request an Event
        </button>
      </div>
    </nav>
  );
}

export function Header({
  title,
  showBack = false,
  onBack,
  onMenu,
  onNotifications,
  rightAction,
  brand = false,
}) {
  return (
    <header className={`top-header ${brand ? "top-header--brand" : ""}`}>
      <button
        type="button"
        className="icon-button icon-button--plain"
        onClick={showBack ? onBack : onMenu}
        aria-label={showBack ? "Go back" : "Open menu"}
      >
        {showBack ? <span className="back-glyph">‹</span> : <Menu size={22} />}
      </button>

      {brand ? (
        <div className="header-brand" aria-label="Terev">
          <LogoMark size="tiny" quiet />
          <span>Terev</span>
        </div>
      ) : (
        <h1 className="header-title">{title}</h1>
      )}

      {rightAction ? (
        rightAction
      ) : onNotifications ? (
        <button
          type="button"
          className="icon-button icon-button--plain"
          onClick={onNotifications}
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>
      ) : (
        <span className="header-spacer" aria-hidden="true" />
      )}
    </header>
  );
}

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "venues", label: "Venues", icon: Utensils },
  { id: "favorites", label: "Favorites", icon: Heart },
  { id: "bookings", label: "Bookings", icon: Calendar },
  { id: "profile", label: "Profile", icon: User },
];

export function BottomNav({ active = "home", onNavigate }) {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.id;

        return (
          <button
            key={item.id}
            type="button"
            className={`bottom-nav__item ${isActive ? "is-active" : ""}`}
            onClick={() => onNavigate?.(item.id)}
          >
            <Icon size={20} strokeWidth={isActive ? 2.6 : 2} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
