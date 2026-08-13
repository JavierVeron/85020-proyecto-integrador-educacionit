
import productos from "../../../assets/productos.json"
import { AGREGAR_PRODUCTO_CARRITO, DECREMENTAR_ITEM, ELIMINAR_PRODUCTO_CARRITO, GENERAR_PEDIDO, INCREMENTAR_ITEM, VACIAR_CARRITO } from "../types/CartTypes";

const cargarCarritoLS = () => {    
    return JSON.parse(localStorage.getItem("carrito")) || [];
}

const guardarCarritoLS = (carrito) => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

const initialState = {
    carrito:cargarCarritoLS(),
    total:cargarCarritoLS().reduce((acum, item) => acum += item.cantidad, 0),
    suma:0
}

const CartReducer = (state = initialState, action) => {
    let producto, carrito, total, suma;

    switch(action.type) {
        case AGREGAR_PRODUCTO_CARRITO:
            producto = state.carrito.find(item => item.id == action.payload);

            if (producto) {
                producto.cantidad++;
                carrito = [...state.carrito];
            } else {                                
                producto = productos.find(item => item.id == action.payload);
                producto.cantidad = 1;
                carrito = [...state.carrito, producto];
            }

            total = carrito.reduce((acum, item) => acum += item.cantidad, 0);
            suma = carrito.reduce((acum, item) => acum += item.precio * item.cantidad, 0);
            guardarCarritoLS(carrito);
            console.log("Se agregó el Producto #" + action.payload);

            return {...state, carrito, total, suma};
        case ELIMINAR_PRODUCTO_CARRITO:
            carrito = state.carrito.filter(item => item.id != action.payload);
            total = carrito.reduce((acum, item) => acum += item.cantidad, 0);
            suma = carrito.reduce((acum, item) => acum += item.precio * item.cantidad, 0);
            guardarCarritoLS(carrito);
            console.log("Se eliminó el Producto #" + action.payload);

            return {...state, carrito, total, suma};
        case VACIAR_CARRITO:
            guardarCarritoLS([]);
            console.log("Se vació el Carrito!");

            return {...initialState};
        case INCREMENTAR_ITEM:
            producto = state.carrito.find(item => item.id == action.payload);
            
            if (producto.cantidad < producto.stock) {
                producto.cantidad++;
                carrito = [...state.carrito];
                total = carrito.reduce((acum, item) => acum += item.cantidad, 0);
                suma = carrito.reduce((acum, item) => acum += item.precio * item.cantidad, 0);
                guardarCarritoLS(carrito);
                
                return {...state, carrito, total, suma};
            }
        case DECREMENTAR_ITEM:
            producto = state.carrito.find(item => item.id == action.payload);
        
            if (producto.cantidad > 1) {
                producto.cantidad--;
                carrito = [...state.carrito];
                total = carrito.reduce((acum, item) => acum += item.cantidad, 0);
                suma = carrito.reduce((acum, item) => acum += item.precio * item.cantidad, 0);
                guardarCarritoLS(carrito);
                
                return {...state, carrito, total, suma};
            }
        case GENERAR_PEDIDO:
            console.log("Pedido:");
            console.log(action.payload);            
        default:
            return state;
    }
}

export default CartReducer