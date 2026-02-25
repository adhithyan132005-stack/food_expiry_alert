import { useEffect, useState } from "react"
import axios from "axios"


export function ProductSearch(){
    const[products,setProducts]=useState([])
    const[searchText,setSearchText]=useState("")
    const[categoryFilter,setCategoryFilter]=useState("")
    const[expiryFilter,setExpiryFilter]=useState("")
     useEffect(()=>{
    const fetchProducts=async()=>{
        try{
        const params=new URLSearchParams()
        if(searchText){
            params.append("search",searchText)
        }
        if(categoryFilter){
            params.append("category",categoryFilter)
        }
        if(expiryFilter){
            params.append("expiryStatus",expiryFilter)
        }
 
           const response= await axios.get(`http://localhost:4000/api/search?${params.toString()}`)
           
                setProducts(response.data.data)

        }catch(err){
            console.log(err)
        }
            
        }
        fetchProducts()

        },[searchText,categoryFilter,expiryFilter])
    



    return(
        <div>
            <input type="text"
            placeholder="Search products..."
            value={searchText}
            onChange={e=>setSearchText(e.target.value)}/>

            <select value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)}>
                <option value="">All category</option>
                 <option value="vegetables">vegetables</option>
                  <option value="diary">diary</option>
                   <option value="meat">meat</option>
                    <option value="snack">snack</option>
            </select>
            <select value={expiryFilter} onChange={e=>setExpiryFilter(e.target.value)}>
                <option value="">All</option>
                 <option value="expired">Expired</option>
                  <option value="soon">Expiring soon</option>
                   <option value="safe"> safe</option>
            </select>
            <div>
                {products.map((p)=>(
                    <div key={p._id}>
                        <h3>{p.ProductName}</h3>
                        <p>{p.Category}</p>
                        <p>Expiry: {new Date(p.ExpiryDate).toLocaleDateString()}</p>
                    </div>
                ))}
            </div>
            
        </div>
        

    )

}