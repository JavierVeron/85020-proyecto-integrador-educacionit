import { useEffect, useState } from "react";
import productosJSON from "../assets/productos.json"
import Card from "./Card"
import SinProductos from "./SinProductos";

const Catalogo = () => {
    const [productos, setProductos] = useState(productosJSON);

    // Para validar si no hay productos
    /* useEffect(() => {
        setProductos([]);
    }, []) */

    if (productos.length == 0) {
        return (
            <SinProductos />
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