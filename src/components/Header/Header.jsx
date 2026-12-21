import ThemeToggle from './ThemeToggle.jsx'
import './Header.css'
export default function Header() {
  return (
    <header className="site-header">
      <nav>
        <a href="#home">Benjamin Tito Vargas</a>

        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  )
}
