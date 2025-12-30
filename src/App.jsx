import './App.css'
import CardProduct from './Molecules/Card-Product/CardProduct'
import Header from './Organism/Header/Header'

function App() {
  return (
    <>
    <Header></Header>
    <CardProduct price={"300"} description={"Producto nuevo"} imgSrc={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqrIaOoNLKb_PGfc_nS4s3IVBC8x7x9nYOqQ&s"}></CardProduct>
    </>
  )
}

export default App
