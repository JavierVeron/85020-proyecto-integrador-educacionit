import { Link } from "react-router-dom"
import Logo from "./Logo"
import NavBar from "./NavBar"
import { useContext } from "react"
import { CartContext } from "./context/CartContext"

const Header = () => {
    //const {totalProductosCarrito} = useContext(CartContext);
    const totalProductosCarrito = 0;

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-1">
                    <Logo />
                </div>
                <div className="col-md-9">
                    <NavBar />
                </div>
                <div className="col-md-2 d-flex justify-content-end align-items-center">
                    <Link to={"/alta"} className="btn btn-sm btn-dark fw-bold rounded-pill px-3 me-2">Ingresar</Link>
                    <Link to={"/carrito"} className="position-relative text-dark">
                        <i className="bi bi-bag fs-4"></i>
                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{totalProductosCarrito}</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Header