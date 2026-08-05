import { useContext } from "react"
import { CartContext } from "./context/CartContext"
import { Link } from "react-router-dom";

const CarritoDeCompras = () => {
    const {carrito, eliminarProductoDelCarrito, vaciarCarrito, totalProductosCarrito, sumaProductosCarrito, aumentarItem, decrementarItem} = useContext(CartContext);

    if (totalProductosCarrito() == 0) {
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

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-8 offset-md-2">
                    <table className="table">
                        <tbody>
                            <tr>
                                <td className="text-end" colSpan={5}>
                                    <button className="btn btn-sm btn-dark fw-bold rounded-pill px-3" onClick={vaciarCarrito}>Vaciar</button>
                                </td>
                            </tr>
                            {
                                carrito.map(item => (
                                    <tr key={item.id}>
                                        <td>
                                            <img src={item.foto} alt={item.nombre} width={80} />
                                        </td>
                                        <td>
                                            <p><b>{item.nombre}</b><br /><span className="text-secondary fw-light">{item.detalles.slice(0, 50) + "..."}</span></p>
                                        </td>
                                        <td>
                                            <p><b>${item.precio * item.cantidad}</b><br /><span className="text-secondary">${item.precio}</span></p>
                                        </td>
                                        <td>
                                            <p><button className="btn btn-sm btn-dark fw-bold rounded-pill px-3 mx-1" onClick={() => {decrementarItem(item.id)}}>-</button>x{item.cantidad}<button className="btn btn-sm btn-dark fw-bold rounded-pill px-3 mx-1" onClick={() => {aumentarItem(item.id)}}>+</button></p>
                                        </td>
                                        <td className="text-end">
                                            <button className="btn btn-sm btn-dark fw-bold rounded-pill px-3" onClick={() => {eliminarProductoDelCarrito(item.id)}}>Eliminar</button>
                                        </td>
                                    </tr>
                                ))
                            }
                            <tr>
                                <td colSpan={2}><b>Total a Pagar</b></td>
                                <td><b>${sumaProductosCarrito()}</b></td>
                                <td colSpan={2}>&nbsp;</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default CarritoDeCompras