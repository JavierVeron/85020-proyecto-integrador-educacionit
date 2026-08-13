import { useDispatch } from "react-redux"
import { AGREGAR_PRODUCTO_CARRITO_ACTION } from "./redux/actions/CartActions";
import { useContext } from "react";
import { ModalContext } from "./context/ModalContext";

const Card = ({item}) => {
    const {mostrarNotificacion} = useContext(ModalContext);
    const dispatch = useDispatch();

    const agregarProductoAlCarrito = (id) => {
        dispatch(AGREGAR_PRODUCTO_CARRITO_ACTION(id));
        mostrarNotificacion("Se agregó el Producto #" + id);
    }

    return (
        <div className="col-md-4">
            <div className="row mb-5">
                <div className="col-md-4">
                    <img src={item.foto} alt={item.nombre} className="img-fluid" />
                </div>
                <div className="col-md-8">
                    <p><b>${item.precio}</b><br /><b>{item.nombre}</b><br /><span className="text-secondary fw-light">{item.detalles.slice(0, 50) + "..."}</span></p>
                    <p><button className="btn btn-sm btn-dark fw-bold rounded-pill px-3" onClick={() => {agregarProductoAlCarrito(item.id)}}>Agregar</button></p>
                </div>
            </div>
        </div>
    )
}

export default Card