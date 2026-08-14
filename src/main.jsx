import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import CartContextProvider from './components/context/CartContext.jsx'
import App from './App.jsx'
import './index.css'
import { Provider } from "react-redux";
import store from './components/redux/sagas/store.js'

createRoot(document.getElementById('root')).render(<Provider store={store}><BrowserRouter><App /></BrowserRouter></Provider>)
