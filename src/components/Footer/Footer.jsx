import './Footer.css'

const currentYear = new Date().getFullYear()

export default function Footer() {
    return (
        <footer className = "site-footer">
            <p>&copy; {currentYear} Benjamin Vargas</p>
        </footer>
    )
}