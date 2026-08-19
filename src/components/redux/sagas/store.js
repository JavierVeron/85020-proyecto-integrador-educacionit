import { applyMiddleware, createStore } from "redux";
import { all } from 'redux-saga/effects';
import createSagaMiddleware from "redux-saga";
import RootReducer from "../reducers/RootReducer";
import productSaga from "./productSaga.js";
import cartSaga from "./cartSaga.js";

const sagaMiddleware = createSagaMiddleware();

const store = createStore(RootReducer, applyMiddleware(sagaMiddleware));

function* rootSaga() {
    yield all([
        productSaga(),
        cartSaga()
    ]);
}

sagaMiddleware.run(rootSaga);

export default store;