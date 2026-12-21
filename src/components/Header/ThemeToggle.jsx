import { FiMonitor, FiSun, FiMoon } from 'react-icons/fi'

const themes = [
  { value: 'system', label: 'Use system theme', Icon: FiMonitor },
  { value: 'light', label: 'Light mode', Icon: FiSun },
  { value: 'dark', label: 'Dark mode', Icon: FiMoon },
]

function changeTheme(event) {
  const theme = event.target.value
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // The selection still works for this visit.
  }
}

export default function ThemeToggle() {
  const current = document.documentElement.dataset.theme ?? 'system'

  return (
    <div className="theme-toggle" role="radiogroup" aria-label="Color theme">
      {themes.map(({ value, label, Icon }) => (
        <label key={value} title={label}>
          <input type="radio" name="theme" value={value} aria-label={label}
            defaultChecked={current === value} onChange={changeTheme} />
          <Icon aria-hidden="true" />
        </label>
      ))}
    </div>
  )
}
