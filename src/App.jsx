import Alta from "./components/Alta"
import CarritoDeCompras from "./components/CarritoDeCompras"
import Catalogo from "./components/Catalogo"
import Footer from "./components/Footer"
import Header from "./components/Header"
import { Routes, Route } from "react-router-dom"
import Nosotros from "./components/Nosotros"

const App = () => {
    return (
        <>
            <Header />
            <Routes>
                <Route path="/" element={<Catalogo />} />
                <Route path="/pedir" element={<Catalogo />} />
                <Route path="/nosotros" element={<Nosotros />} />
                <Route path="/alta" element={<Alta />} />
                <Route path="/carrito" element={<CarritoDeCompras />} />
            </Routes>
            <Footer />
        </>
    )
}

export default App