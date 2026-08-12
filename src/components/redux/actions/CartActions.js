import { AGREGAR_PRODUCTO, DECREMENTAR_ITEM, ELIMINAR_PRODUCTO, INCREMENTAR_ITEM, VACIAR_CARRITO } from "../types/CartTypes";

export const AGREGAR_PRODUCTO_ACTION = (id) => ({type:AGREGAR_PRODUCTO, payload:id});
export const ELIMINAR_PRODUCTO_ACTION = (id) => ({type:ELIMINAR_PRODUCTO, payload:id});
export const VACIAR_CARRITO_ACTION = {type:VACIAR_CARRITO};
export const INCREMENTAR_ITEM_ACTION = (id) => ({type:INCREMENTAR_ITEM, payload:id});
export const DECREMENTAR_ITEM_ACTION = (id) => ({type:DECREMENTAR_ITEM, payload:id});