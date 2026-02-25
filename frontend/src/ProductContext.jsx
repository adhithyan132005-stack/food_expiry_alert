import { createContext,useState } from "react";
export const ProductContext=createContext()
export function ProductProvider({children}){
    const[SavedId,setSavedId]=useState(null)
    const[Products,setProducts]=useState([])
    return(
        <ProductContext.Provider value={{SavedId,setSavedId,Products,setProducts}}>
            {children}
        </ProductContext.Provider>
    )
}