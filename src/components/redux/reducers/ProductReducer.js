import { AGREGAR_PRODUCTO, AGREGAR_PRODUCTO_OK, EDITAR_PRODUCTO, EDITAR_PRODUCTO_OK, ELIMINAR_PRODUCTO, ELIMINAR_PRODUCTO_OK, ERROR_PRODUCTOS_API, OBTENER_PRODUCTOS, OBTENER_PRODUCTOS_OK } from "../types/ProductTypes"

const calcularTotal = (productos) => {
    return productos.length;
}

const initialState = {
    productos:[],
    loading:false,
    error:null,
    total:0
};

const ProductReducer = (state = initialState, action) => {    
    switch(action.type) {     
        case OBTENER_PRODUCTOS:
        case AGREGAR_PRODUCTO:
        case EDITAR_PRODUCTO:
        case ELIMINAR_PRODUCTO:
            return {...state, loading:true, error:false}
        case OBTENER_PRODUCTOS_OK:
            return {...state, loading:false, productos:action.payload, total:calcularTotal(action.payload)};
        case AGREGAR_PRODUCTO_OK: {
            const productos = [...state.productos, action.payload];
            return {...state, loading:false, productos, total:calcularTotal(productos)};
        }
        case EDITAR_PRODUCTO_OK:
            return {...state, loading:false, productos:state.productos.map((item) => item.id === action.payload.id ? action.payload : item)};
        case ELIMINAR_PRODUCTO_OK: {
            const productos = state.productos.filter((item) => item.id !== action.payload);
            return {...state, loading:false, productos, total:calcularTotal(productos)};
        }
        case ERROR_PRODUCTOS_API:
            return {...state, loading:false, error:action.payload};
        default:
            return state;
    }
}

export default ProductReducer