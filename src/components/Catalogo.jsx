import { useEffect, useState } from "react";
import Card from "./Card"
import SinProductos from "./SinProductos";
import { useDispatch, useSelector } from "react-redux";
import Loading from "./Loading";
import { OBTENER_PRODUCTOS_ACTION } from "./redux/actions/ProductActions";

const Catalogo = () => {
    const dispatch = useDispatch();
    const { productos, loading, error, total } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(OBTENER_PRODUCTOS_ACTION());
    }, [dispatch]);

    if (loading) {
        return (
            <Loading />
        )
    }

    if (total == 0) {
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