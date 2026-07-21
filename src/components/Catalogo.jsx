import { useEffect, useState } from "react";
import productosJSON from "../assets/productos.json"
import Card from "./Card"

const Catalogo = () => {
    const [productos, setProductos] = useState(productosJSON);

    /* useEffect(() => {
        setProductos([]);
    }, []) */

    if (productos.length == 0) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col text-center">
                        <p className="fs-1"><i className="bi bi-fork-knife"></i></p>
                        <h1 className="fw-bold">No se encontaron Productos!</h1>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container-fluid bg-secondary-subtle py-5">
            <div className="container bg-white py-3 rounded-3">
                <div className="row">
                    {
                        productos.map(item => (
                            <Card key={item.id} item={item} />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Catalogo