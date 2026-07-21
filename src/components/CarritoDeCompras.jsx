import productosJSON from "../assets/productos.json"

const CarritoDeCompras = () => {
    const producto1 = productosJSON.find(item => item.id == 1);
    const producto2 = productosJSON.find(item => item.id == 6);
    const carrito = [producto1, producto2];
    //const carrito = [];

    if (carrito.length == 0) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col text-center">
                        <p className="fs-1"><i className="bi bi-cart"></i></p>
                        <h1 className="fw-bold">Tu carrito está vacío</h1>
                        <p>¿Qué esperas? Explora nuestro menú y empieza a comprar.</p>
                        <p><button className="btn btn-dark rounded-pill px-5">Explorar menú</button></p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6 offset-md-3">
                    <table className="table">
                        <tbody>
                            {
                                carrito.map(item => (
                                    <tr key={item.id}>
                                        <td>
                                            <img src={item.foto} alt={item.nombre} width={80} />
                                        </td>
                                        <td>
                                            <p><b>{item.nombre}</b><br /><span className="text-secondary fw-light">{item.detalles.slice(0, 50) + "..."} x1</span></p>
                                            <p><b>Eliminar</b></p>
                                        </td>
                                        <td>
                                            <p><b>${item.precio}</b><br /><span className="text-secondary">${item.precio}</span></p>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default CarritoDeCompras