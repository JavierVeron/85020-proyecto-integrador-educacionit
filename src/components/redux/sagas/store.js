import { applyMiddleware, createStore } from "redux";
import createSagaMiddleware from "redux-saga"
import RootReducer from "../reducers/RootReducer"
import mySaga from "./sagas.js"

const sagaMiddleware = createSagaMiddleware();

const store = createStore(RootReducer, applyMiddleware(sagaMiddleware));

sagaMiddleware.run(mySaga);

export default store;