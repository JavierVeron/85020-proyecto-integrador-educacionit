import productosJSON from "../assets/productos.json"
import Card from "./Card"

const Catalogo = () => {
    return (
        <div className="container-fluid bg-secondary-subtle py-5">
            <div className="container bg-white py-3 rounded-3">
                <div className="row">
                    {
                        productosJSON.map(item => (
                            <Card key={item.id} item={item} />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Catalogo