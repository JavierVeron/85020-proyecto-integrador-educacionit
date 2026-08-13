import { Link } from "react-router-dom";
import CarritoVacio from "./CarritoVacio";
import { useDispatch, useSelector } from "react-redux";
import { DECREMENTAR_ITEM_ACTION, ELIMINAR_PRODUCTO_CARRITO_ACTION, INCREMENTAR_ITEM_ACTION, VACIAR_CARRITO_ACTION } from "./redux/actions/CartActions";
import { useContext } from "react";
import { ModalContext } from "./context/ModalContext";

const CarritoDeCompras = () => {
    const {mostrarNotificacion} = useContext(ModalContext);
    const carrito = useSelector(state => state.cart.carrito);
    const totalProductosCarrito = useSelector(state => state.cart.total);
    const sumaProductosCarrito = useSelector(state => state.cart.suma);
    const dispatch = useDispatch();

    const eliminarProductoDelCarrito = (id) => {
        dispatch(ELIMINAR_PRODUCTO_CARRITO_ACTION(id));
        mostrarNotificacion("Se eliminó el Producto #" + id, "warning");
    }

    const vaciarCarrito = () => {
        dispatch(VACIAR_CARRITO_ACTION);
        mostrarNotificacion("Se vacío el Carrito!", "warning");
    }

    const incrementarItem = (id) => {
        dispatch(INCREMENTAR_ITEM_ACTION(id));
    }

    const decrementarItem = (id) => {
        dispatch(DECREMENTAR_ITEM_ACTION(id));
    }

    if (totalProductosCarrito == 0) {
        return (
            <CarritoVacio />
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
                                            <p><button className="btn btn-sm btn-dark fw-bold rounded-pill px-3 mx-1" onClick={() => {decrementarItem(item.id)}}>-</button>x{item.cantidad}<button className="btn btn-sm btn-dark fw-bold rounded-pill px-3 mx-1" onClick={() => {incrementarItem(item.id)}}>+</button></p>
                                        </td>
                                        <td className="text-end">
                                            <button className="btn btn-sm btn-dark fw-bold rounded-pill px-3" onClick={() => {eliminarProductoDelCarrito(item.id)}}>Eliminar</button>
                                        </td>
                                    </tr>
                                ))
                            }
                            <tr>
                                <td colSpan={2}><b>Total a Pagar</b></td>
                                <td><b>${sumaProductosCarrito}</b></td>
                                <td colSpan={2} className="text-end"><Link to={"/checkout"} className="btn btn-sm btn-dark fw-bold rounded-pill px-3">Checkout</Link></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default CarritoDeCompras