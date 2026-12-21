import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'
import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">Contact</h2>
        <p>
          Have a question about one of my projects or an idea for making
          technology more accessible? I’d love to hear from you.
        </p>
      </div>
      <address>
        <a href="https://www.linkedin.com/in/benjamin-vargas-11b86a2b2/">
          <FaLinkedin aria-hidden="true" />
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
        <a href="mailto:bvarga2@uw.edu">
          <FaEnvelope aria-hidden="true" />
          Email <span aria-hidden="true">↗</span>
        </a>
        <a href="https://github.com/Viodbrain">
          <FaGithub aria-hidden="true" />
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </address>
    </section>
  )
}
