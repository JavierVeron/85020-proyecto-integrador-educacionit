import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import CartContextProvider from './components/context/CartContext.jsx'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(<CartContextProvider><BrowserRouter><App /></BrowserRouter></CartContextProvider>)
