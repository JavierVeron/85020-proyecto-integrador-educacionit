import { takeLatest, takeEvery, call, put } from 'redux-saga/effects';
import { AGREGAR_PRODUCTO, AGREGAR_PRODUCTO_OK, EDITAR_PRODUCTO, EDITAR_PRODUCTO_OK, ELIMINAR_PRODUCTO, ELIMINAR_PRODUCTO_OK, ERROR_PRODUCTOS_API, OBTENER_PRODUCTOS, OBTENER_PRODUCTOS_OK } from '../types/ProductTypes';
import mockAPI from "../../mockAPI";

// --- WORKERS ---
function* obtenerProductosWorker() {
  try {
    const response = yield call(mockAPI.get, "/productos");
    yield put({type:OBTENER_PRODUCTOS_OK, payload:response.data});
  } catch (error) {
    yield put({type:ERROR_PRODUCTOS_API, payload:error.message});
  }
}

function* agregarProductoWorker(action) {
  try {
    const response = yield call(mockAPI.post, "/productos", action.payload);
    yield put({type:AGREGAR_PRODUCTO_OK, payload:response.data});
  } catch (error) {
    yield put({type:ERROR_PRODUCTOS_API, payload:error.message});
  }
}

function* editarProductoWorker(action) {
  try {
    const { id, producto } = action.payload;
    const response = yield call(mockAPI.put, "/productos/" + id, producto);
    yield put({type:EDITAR_PRODUCTO_OK, payload:response.data});
  } catch (error) {
    yield put({type:ERROR_PRODUCTOS_API, payload:error.message});
  }
}

function* eliminarProductoWorker(action) {
  try {
    const id = action.payload;
    const response = yield call(mockAPI.delete, "/productos/" + id);
    yield put({type:ELIMINAR_PRODUCTO_OK, payload:id});
  } catch (error) {
    yield put({type:ERROR_PRODUCTOS_API, payload:error.message});
  }
}

// --- WATCHER ---
function* productSaga() {
    yield takeLatest(OBTENER_PRODUCTOS, obtenerProductosWorker);
    yield takeLatest(AGREGAR_PRODUCTO, agregarProductoWorker);
    yield takeLatest(EDITAR_PRODUCTO, editarProductoWorker);
    yield takeEvery(ELIMINAR_PRODUCTO, eliminarProductoWorker);
}

export default productSaga