import './App.css'
import {Routes, Route} from "react-router-dom"
import Header from './components/Header'
import Home from "./pages/Home"
import About from "./pages/About"
import Tools from './pages/ImageCompressor'


function App() {

  return (
    <>
     <Header />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/tools/image-compressor' element={<Tools />} />
    </Routes>

    </>
  )
}

export default App
