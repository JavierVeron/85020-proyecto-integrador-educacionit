import { useContext, useEffect, useState } from "react"
import SinProductos from "./SinProductos";
import { useDispatch, useSelector } from "react-redux";
import { AGREGAR_PRODUCTO_ACTION, EDITAR_PRODUCTO_ACTION, ELIMINAR_PRODUCTO_ACTION, OBTENER_PRODUCTOS_ACTION } from "./redux/actions/ProductActions";
import { ModalContext } from "./context/ModalContext";
import Loading from "./Loading";

const Alta = () => {
    const {mostrarNotificacion, mostrarModal} = useContext(ModalContext);
    const dispatch = useDispatch();
    const { productos, loading, error, total } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(OBTENER_PRODUCTOS_ACTION());
    }, [dispatch]);

    const [nombre, setNombre] = useState("Sandwich Deluxe");
    const [precio, setPrecio] = useState(14200);
    const [marca, setMarca] = useState("KFC");
    const [categoria, setCategoria] = useState("Sandwiches");
    const [detalles, setDetalles] = useState("Sandwich con filete de 120 g de pechuga crujiente, lechuga, tomate, mayonesa, queso y pan brioche, con acompañamiento y bebidas medianas.");
    const [foto, setFoto] = useState("https://www.kfc.com.ar/_next/image?url=https%3A%2F%2Fd7364jmfys2bj.cloudfront.net%2Fproducts%2Fcf76a00d-e9eb-4b8a-a95e-ba47ee9c21bd_1772607837196.png&w=384&q=75&dpl=dpl_7V1bkRW5EaNBFEGZzwaZ8Qp1dQGv");
    const [stock, setStock] = useState(9);
    const [envio, setEnvio] = useState(true);
    const [habilitado, setHabilitado] = useState(false);
    const [modoEdicion, setModoEdicion ] = useState(false);
    const [idProducto, setIdProducto] = useState(0);

    useEffect(() => {
        setHabilitado((nombre != "" && precio != "" && marca != "" && categoria != "" && detalles != "" && foto != "" && stock != "") ? true : false);
    })

    const limpiarFormulario = () => {
        setNombre("");
        setPrecio("");
        setMarca("");
        setCategoria("");
        setDetalles("");
        setFoto("");
        setStock("");
        setEnvio(false);
    }

    const agregarProducto = async () => {
        const producto = {nombre, precio, marca, categoria, detalles, foto, stock, envio};        
        await dispatch(AGREGAR_PRODUCTO_ACTION(producto));
        mostrarNotificacion("Se agregó el Producto!");
    }

    const editarProducto = async () => {
        const producto = {nombre, precio, marca, categoria, detalles, foto, stock, envio};
        await dispatch(EDITAR_PRODUCTO_ACTION(idProducto, producto));
        cancelarEdicion();
        mostrarNotificacion("Se editó el Producto #" + idProducto, "warning");
    } 

    const editarItem = (id) => {
        setModoEdicion(true);
        setIdProducto(id);
        const producto = productos.find(item => item.id == id);
        setNombre(producto.nombre);
        setPrecio(producto.precio);
        setMarca(producto.marca);
        setCategoria(producto.categoria);
        setDetalles(producto.detalles);
        setFoto(producto.foto);
        setStock(producto.stock);
        setEnvio(producto.envio);
    }

    const eliminarItem = async (id) => {
        const producto = productos.find(item => item.id == id);
        mostrarModal("Desea eliminar el Producto: " + producto.nombre + "?", "warning", async () => {
            await dispatch(ELIMINAR_PRODUCTO_ACTION(id));
        });
    }

    const cancelarEdicion = () => {
        setModoEdicion(false);
        setIdProducto(0);
        limpiarFormulario();
    }

    if (loading) {
        return (
            <Loading />
        )
    }

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-6 offset-md-3">
                    <h1 className="fw-bold">Alta de Producto</h1>
                    <form>
                        <div className="mb-3">
                            <label className="form-label">Nombre</label>
                            <input type="text" className="form-control" value={nombre} onInput={(e) => {setNombre(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Precio</label>
                            <input type="text" className="form-control" value={precio} onInput={(e) => {setPrecio(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Marca</label>
                            <input type="text" className="form-control" value={marca} onInput={(e) => {setMarca(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Categoría</label>
                            <input type="text" className="form-control" value={categoria} onInput={(e) => {setCategoria(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Detalles</label>
                            <input type="text" className="form-control" value={detalles} onInput={(e) => {setDetalles(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Foto</label>
                            <input type="text" className="form-control" value={foto} onInput={(e) => {setFoto(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Stock</label>
                            <input type="text" className="form-control" value={stock} onInput={(e) => {setStock(e.target.value)}} />
                        </div>
                        <div className="mb-3 form-check">
                            <input type="checkbox" className="form-check-input" value={envio} checked={envio ? true : false} onChange={(e) => {setEnvio(e.target.checked)}} />
                            <label className="form-check-label">Envío Gratis</label>
                        </div>
                        <button type="button" className={`btn btn-sm btn-dark fw-bold rounded-pill px-3 me-1 ${habilitado ? "" : "disabled"}`} onClick={modoEdicion ? editarProducto : agregarProducto}>{modoEdicion ? "Actualizar" : "Guardar"}</button>{modoEdicion && <button className="btn btn-sm btn-dark fw-bold rounded-pill px-3" onClick={cancelarEdicion}>Cancelar</button>}
                    </form>
                </div>
            </div>
            <div className="row my-5">
                {total == 0 ? <SinProductos /> :
                <table className="table">
                    <thead>
                        <tr>
                            <th scope="col">&nbsp;</th>
                            <th scope="col">Nombre</th>
                            <th scope="col">Marca</th>
                            <th scope="col">Categoría</th>
                            <th scope="col">Precio</th>
                            <th scope="col">Stock</th>
                            <th scope="col">Envío Gratis</th>
                            <th scope="col">&nbsp;</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            productos.map(item => (
                                <tr key={item.id} className={`${idProducto == item.id ? "table-active" : ""}`}>
                                    <td><img src={item.foto} alt={item.nombre} width={80} /></td>
                                    <td className="align-middle">{item.nombre}</td>
                                    <td className="align-middle">{item.marca}</td>
                                    <td className="align-middle">{item.categoria}</td>
                                    <td className="align-middle">${item.precio}</td>
                                    <td className="align-middle">{item.stock}</td>
                                    <td className="align-middle">{item.envio ? <b>Sí</b> : "No"}</td>
                                    <td className="align-middle text-end"><button className="btn btn-sm btn-dark fw-bold rounded-pill px-3 me-1" onClick={() => {editarItem(item.id)}}>Editar</button><button className={`btn btn-sm btn-dark fw-bold rounded-pill px-3 ${modoEdicion ? "disabled" : ""}`} onClick={() => {eliminarItem(item.id)}}>Eliminar</button></td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>}
            </div>
        </div>
    )
}

export default Alta