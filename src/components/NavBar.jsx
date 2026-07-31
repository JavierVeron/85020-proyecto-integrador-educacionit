import { Link } from "react-router-dom"

const NavBar = () => {
    return (
        <ul className="nav">
            <li className="nav-item">
                <Link to={"/pedir"} className="nav-link text-dark fw-bold">Pedir</Link>
            </li>
            <li className="nav-item">
                <a className="nav-link text-dark fw-bold" href="https://forms.office.com/r/wF3hH2xr3Z" target="_blank">Contacto</a>
            </li>
            <li className="nav-item">
                <Link to={"/"} className="nav-link text-dark fw-bold" href="#">Restaurantes</Link>
            </li>
            <li className="nav-item">
                <Link to={"/nosotros"} className="nav-link text-dark fw-bold" href="#">Nosotros</Link>
            </li>
        </ul>
    )
}

export default NavBar