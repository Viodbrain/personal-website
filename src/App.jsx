import Contact from './components/Contact/Contact.jsx'
import Projects from './components/Projects/Projects.jsx'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import About from './components/About/About.jsx'
import './App.css'
function App() {
  return (
    <>
      <Header />
      
      <main>
        <About />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
