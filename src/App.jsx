
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Inicio from './page/Inicio'
import Footer from './components/Footer'
import Movil from './page/Movil'
import Laptops from './page/Laptops'
import Relojes from './page/Relojes'
import Detalle from './page/Detalle'
import Categorias from './page/Categorias'

const App = () => {
  return (
    <BrowserRouter>
    <div className='app'>
      <Header/>
      <Routes>
        <Route path='/' element={<Inicio/>}/>
        <Route path='/inicio' element={<Inicio/>}/>
        <Route path='/movil' element={<Movil/>}/>
        <Route path='/laptops' element={<Laptops/>}/>
        <Route path='/relojes' element={<Relojes/>}/>
        <Route path='/categorias/:cat' element={<Categorias/>}/>
        <Route path='/detalle/:id/:titulo' element={<Detalle/>}/>

      </Routes>
      <Footer/>
    </div>
    
    </BrowserRouter>

  )
}

export default App