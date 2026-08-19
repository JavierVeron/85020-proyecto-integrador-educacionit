import { takeLatest, call, put } from 'redux-saga/effects';
import mockAPI from "../../mockAPI";
import { ERROR_PEDIDO_API, GENERAR_PEDIDO, GENERAR_PEDIDO_OK, VACIAR_CARRITO } from '../types/CartTypes';

// --- WORKERS ---
function* generarPedidoWorker(action) {
  try {
    const response = yield call(mockAPI.post, "/pedidos", action.payload);
    yield put({type:GENERAR_PEDIDO_OK, payload:response.data});
    yield put({type:VACIAR_CARRITO});
  } catch (error) {
    yield put({type:ERROR_PEDIDO_API, payload:error.message});
  }
}

// --- WATCHER ---
function* cartSaga() {
    yield takeLatest(GENERAR_PEDIDO, generarPedidoWorker);
}

export default cartSaga