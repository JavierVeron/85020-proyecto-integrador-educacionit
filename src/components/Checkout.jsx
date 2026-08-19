import { useState } from "react"
import { Link } from "react-router-dom";
import CarritoVacio from "./CarritoVacio";
import { useDispatch, useSelector } from "react-redux";
import { GENERAR_PEDIDO_ACTION } from "./redux/actions/CartActions";
import Loading from "./Loading";

const Checkout = () => {
    const dispatch = useDispatch();
    const { carrito, loading, error, total, suma, pedidoRealizado } = useSelector((state) => state.cart);
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [telefono, setTelefono] = useState("");

    const generarPedido = async () => {
        const comprador = {nombre, email, telefono};        
        const productos = carrito.map(item => ({id:item.id, nombre:item.nombre, precio:item.precio, cantidad:item.cantidad}));
        const fechaActual = new Date();
        const fecha = `${fechaActual.getDate()}-${fechaActual.getMonth()+1}-${fechaActual.getHours()} ${fechaActual.getHours()}:${fechaActual.getMinutes()}:${fechaActual.getSeconds()}`; // DD-MM-AAAA H:M:S
        const total = suma;
        const pedido = {comprador, productos, fecha, total};
        dispatch(GENERAR_PEDIDO_ACTION(pedido));
    }

    if (loading) {
        return (
            <Loading />
        )
    }

    if (pedidoRealizado) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col text-center">
                        <h1>Gracias por tu Compra!</h1>
                        <h3>Tu pedido fue realizado exitosamente!</h3>
                        <p><Link to={"/"} className="btn btn-dark rounded-pill px-5">Voler al Menú Principal</Link></p>
                    </div>
                </div>
            </div>
        )
    }

    if (pedidoRealizadototal == 0) {
        return (
            <CarritoVacio />
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <form>
                        <div className="mb-3">
                            <label className="form-label">Nombre</label>
                            <input type="text" className="form-control" value={nombre} onInput={(e) => {setNombre(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input type="text" className="form-control" value={email} onInput={(e) => {setEmail(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Teléfono</label>
                            <input type="text" className="form-control" value={telefono} onInput={(e) => {setTelefono(e.target.value)}} />
                        </div>
                        <button type="button" className="btn btn-primary" onClick={generarPedido}>Generar Pedido</button>
                    </form>
                </div>
                <div className="col">
                    <table className="table">
                        <tbody>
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
                                            <p>x{item.cantidad}</p>
                                        </td>
                                        <td>
                                            <p><b>${item.precio * item.cantidad}</b><br /><span className="text-secondary">${item.precio}</span></p>
                                        </td>
                                    </tr>
                                ))
                            }
                            <tr>
                                <td colSpan={3}><b>Total a Pagar</b></td>
                                <td><b>${suma}</b></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Checkout