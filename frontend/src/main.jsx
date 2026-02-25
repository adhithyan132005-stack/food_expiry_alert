
import { createRoot } from 'react-dom/client'
import "./App.css"

import App from './App'
import { ProductProvider } from './ProductContext'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
     <ProductProvider>
    <App/>
    </ProductProvider>
    </BrowserRouter>
   
  
  
)
