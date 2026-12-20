import Projects from './components/Projects.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import About from './components/About.jsx'
import './App.css'
function App() {
  return (
    <>
      <Header />
      
      <main>
        <About />
        <Projects />
      </main>

      <Footer />
    </>
  )
}

export default App
