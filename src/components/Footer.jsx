import './Footer.css'

export default function Footer() {
    return (
        <footer className = "site-footer">
            <p>&copy; {new Date().getFullYear()} Benjamin Vargas</p>
        </footer>
    )
}