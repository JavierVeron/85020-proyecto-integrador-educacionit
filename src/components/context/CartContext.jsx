import { createContext, useEffect, useState } from "react";
import mockAPI from "../mockAPI";

export const CartContext = createContext("");

const CartContextProvider = ({children}) => {
    const [productos, setProductos] = useState([]);
    const [carrito, setCarrito] = useState([]);
    const [actualizar, setActualizar] = useState(true);

    useEffect(() => {
        (async () => {
            if (actualizar) {
                await obtenerProductos();
                setActualizar(false);
            }
        })();
    }, [actualizar])

    // Funciones de Productos
    const obtenerProductos = async () => {
        const response = await mockAPI.get("/productos");
        setProductos(response.data);
        return response.data;
    }

    const agregarProductoContexto = async (producto) => {
        const response = await mockAPI.post("/productos", producto);
        setActualizar(true);  
        console.log("Se agregó el Producto #" + response.data.id);
    }

    const editarProductoContexto = async (id, item) => {   
        await mockAPI.put("/productos/" + id, item);
        setActualizar(true);
        console.log("Se actualizó el Producto #" + id);
    }

    const eliminarProductoContexto = async (id) => {
        await mockAPI.delete("/productos/" + id);
        setActualizar(true);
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

    const generarPedidoContexto = async (pedido) => {
        await mockAPI.post("/pedidos", pedido);
        console.log("Tu pedido fue enviado correctamente!");
    }

    return <CartContext.Provider value={{productos, carrito, obtenerProductos, agregarProductoContexto, editarProductoContexto, eliminarProductoContexto, totalProductos, agregarProductoAlCarrito, eliminarProductoDelCarrito, vaciarCarrito, totalProductosCarrito, sumaProductosCarrito, aumentarItem, decrementarItem, generarPedidoContexto}}>
        {children}
    </CartContext.Provider>
}

export default CartContextProvider