
import productos from "../../../assets/productos.json"
import { AGREGAR_PRODUCTO_CARRITO, DECREMENTAR_ITEM, ELIMINAR_PRODUCTO_CARRITO, ERROR_PEDIDO_API, GENERAR_PEDIDO, GENERAR_PEDIDO_OK, INCREMENTAR_ITEM, VACIAR_CARRITO } from "../types/CartTypes";

const cargarCarritoLS = () => {    
    return JSON.parse(localStorage.getItem("carrito")) || [];
}

const guardarCarritoLS = (carrito) => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

const calcularTotales = (carrito) => ({
    total:carrito.reduce((acum, item) => acum += item.cantidad, 0),
    suma:carrito.reduce((acum, item) => acum += item.precio * item.cantidad, 0)
})

const carrito = cargarCarritoLS();

const initialState = {
    carrito,
    ...calcularTotales(carrito),
    pedidoRealizado:false,
    error:false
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
            
            guardarCarritoLS(carrito);
            console.log("Se agregó el Producto #" + action.payload);

            return {...state, carrito, ...calcularTotales(carrito)};
        case ELIMINAR_PRODUCTO_CARRITO:
            carrito = state.carrito.filter(item => item.id != action.payload);
            guardarCarritoLS(carrito);
            console.log("Se eliminó el Producto #" + action.payload);

            return {...state, carrito, ...calcularTotales(carrito)};
        case VACIAR_CARRITO:
            guardarCarritoLS([]);
            console.log("Se vació el Carrito!");

            return {...state, carrito:[], total:0, suma:0};
        case INCREMENTAR_ITEM:
            producto = state.carrito.find(item => item.id == action.payload);
            
            if (producto.cantidad < producto.stock) {
                producto.cantidad++;
                carrito = [...state.carrito];
                guardarCarritoLS(carrito);
                
                return {...state, carrito, ...calcularTotales(carrito)};
            }
        case DECREMENTAR_ITEM:
            producto = state.carrito.find(item => item.id == action.payload);
        
            if (producto.cantidad > 1) {
                producto.cantidad--;
                carrito = [...state.carrito];
                guardarCarritoLS(carrito);
                
                return {...state, carrito, ...calcularTotales(carrito)};
            }
        case GENERAR_PEDIDO:
            return {...state, pedidoRealizado:true, pedido:action.payload};
        case GENERAR_PEDIDO_OK:
            return {...state, pedidoRealizado:false, error:false};
        case ERROR_PEDIDO_API:
            return {...state, pedidoRealizado:false, error:action.payload};
        default:
            return state;
    }
}

export default CartReducer