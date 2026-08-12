import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import CartContextProvider from './components/context/CartContext.jsx'
import App from './App.jsx'
import './index.css'
import { createStore } from "redux";
import { Provider } from "react-redux";
import RootReducer from './components/redux/reducers/RootReducer.js'

const store = createStore(RootReducer);

createRoot(document.getElementById('root')).render(<Provider store={store}><BrowserRouter><App /></BrowserRouter></Provider>)
