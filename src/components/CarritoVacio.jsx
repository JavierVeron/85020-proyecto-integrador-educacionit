import { Link } from "react-router-dom"

const CarritoVacio = () => {
    return (
        <div className="container my-5">
            <div className="row">
                <div className="col text-center">
                    <p className="fs-1"><i className="bi bi-cart"></i></p>
                    <h1 className="fw-bold">Tu carrito está vacío</h1>
                    <p>¿Qué esperas? Explora nuestro menú y empieza a comprar.</p>
                    <p><Link to={"/"} className="btn btn-dark rounded-pill px-5">Explorar menú</Link></p>
                </div>
            </div>
        </div>
    )
}

export default CarritoVacio