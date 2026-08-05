import { createContext, useEffect, useState } from "react";
import mockAPI from "../mockAPI";

export const CartContext = createContext("");

const CartContextProvider = ({children}) => {
    const [productos, setProductos] = useState([]);
    const [carrito, setCarrito] = useState([]);

    useEffect(() => {
        (async () => {
            const response = await mockAPI.get("/productos");
            setProductos(response.data);
        })();
    })

    // Funciones de Productos
    const agregarProductoContexto = async (producto) => {
        const response = await mockAPI.post("/productos", producto);        
        console.log("Se agregó el Producto #" + response.data.id);
    }

    const editarProductoContexto = (id, item) => {        
        const producto = productos.find(item => item.id == id);        
        producto.nombre = item.nombre;
        producto.precio = item.precio;
        producto.marca = item.marca;
        producto.categoria = item.categoria;
        producto.detalles = item.detalles;
        producto.foto = item.foto;
        producto.stock = item.stock;
        producto.envio = item.envio;
        console.log("Se actualizó el Producto #" + id);
    }

    const eliminarProductoContexto = (id) => {
        const productosActualizados = productos.filter(item => item.id != id);
        setProductos(productosActualizados);
        console.log("Se eliminó el Producto #" + id);
    }

    const totalProductos = () => {
        return productos.length;
    }

    // Funciones de Carrito
    const agregarProductoAlCarrito = (id) => {
        let producto = carrito.find(item => item.id == id);
        
        if (producto) {
            producto.cantidad++;
            setCarrito([...carrito]);
        } else {
            producto = productos.find(item => item.id == id);
            producto.cantidad = 1;
            setCarrito([...carrito, producto]);
        }

        console.log("Se agregó al Carrito el Producto #" + id);
    }

    const eliminarProductoDelCarrito = (id) => {
        const carritoActualizado = carrito.filter(item => item.id != id);
        setCarrito([...carritoActualizado]);
        console.log("Se eliminó del Carrito el Producto #" + id);
    }

    const vaciarCarrito = (id) => {
        setCarrito([]);
        console.log("Se vació el Carrito!");
    }

    const totalProductosCarrito = () => {
        return carrito.reduce((acum, item) => acum += item.cantidad, 0);
    }

    const sumaProductosCarrito = () => {
        return carrito.reduce((acum, item) => acum += item.precio * item.cantidad, 0);
    }

    const aumentarItem = (id) => {
        const producto = carrito.find(item => item.id == id);
        
        if (producto.cantidad < producto.stock) {
            producto.cantidad++;
            setCarrito([...carrito]);
        }
    }

    const decrementarItem = (id) => {
         const producto = carrito.find(item => item.id == id);
        
        if (producto.cantidad > 1) {
            producto.cantidad--;
            setCarrito([...carrito]);
        }
    }

    return <CartContext.Provider value={{productos, carrito, agregarProductoContexto, editarProductoContexto, eliminarProductoContexto, totalProductos, agregarProductoAlCarrito, eliminarProductoDelCarrito, vaciarCarrito, totalProductosCarrito, sumaProductosCarrito, aumentarItem, decrementarItem}}>
        {children}
    </CartContext.Provider>
}

export default CartContextProvider