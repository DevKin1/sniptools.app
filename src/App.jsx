import './App.css'
import {Routes, Route} from "react-router-dom"
import Header from './components/Header'
import Footer from './components/Footer'
import Home from "./pages/Home"
import About from "./pages/About"
import Tools from './pages/ImageCompressor'
import GradientGenerator from "./pages/GradientGenerator"


function App() {

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/tools/image-compressor" element={<Tools />} />
          <Route path="/tools/gradient-generator" element={<GradientGenerator />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
