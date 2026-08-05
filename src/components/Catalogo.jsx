import { useContext, useEffect, useState } from "react";
import Card from "./Card"
import SinProductos from "./SinProductos";
import { CartContext } from "./context/CartContext";

const Catalogo = () => {
    const {productos, totalProductos} = useContext(CartContext);

    if (totalProductos() == 0) {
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