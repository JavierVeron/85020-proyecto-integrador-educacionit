import cursosJSON from "../../../assets/productos.json"
import { AGREGAR_PRODUCTO, EDITAR_PRODUCTO, ELIMINAR_PRODUCTO } from "../types/ProductTypes"

const initialState = {
    productos:cursosJSON,
    total:cursosJSON.length
}

const ProductReducer = (state = initialState, action) => {
    let id, producto, productos, total;

    switch(action.type) {        
        case AGREGAR_PRODUCTO:            
            id = state.productos.length + 1;
            producto = {id, ...action.payload};
            productos = [...state.productos, producto];
            total = productos.length;
            console.log("Se agregó el Producto #" + id);
            
            return {...state, productos, total};
        case EDITAR_PRODUCTO:
            producto = state.productos.find(item => item.id == action.payload.id);
            producto.nombre = action.payload.producto.nombre;
            producto.precio = action.payload.producto.precio;
            producto.marca = action.payload.producto.marca;
            producto.categoria = action.payload.producto.categoria;
            producto.detalles = action.payload.producto.detalles;
            producto.foto = action.payload.producto.foto;
            producto.stock = action.payload.producto.stock;
            producto.envio = action.payload.producto.envio;
            console.log("Se editó el Producto #" + action.payload.id);

            return {...state};
        case ELIMINAR_PRODUCTO:            
            productos = state.productos.filter(item => item.id != action.payload);            
            total = productos.length;
            console.log("Se eliminó el Producto #" + action.payload);

            return {...state, productos, total};
        default:
            return state;
    }
}

export default ProductReducer