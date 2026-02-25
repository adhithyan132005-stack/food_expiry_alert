// import axios from "axios"
// import { useContext, useEffect, useState } from "react"
// import{ProductContext}from "./ProductContext"

// export default function ExpiryStatus(){
//     const{SavedId}=useContext(ProductContext)
//     //const[ExpiryStatus,setExpiryStatus]=useState(null)
//     const{Products,setProducts}=useContext(ProductContext)
    

//     useEffect(()=>{
//         axios.get(`http://localhost:4000/api/product/${SavedId}/status`)

//         .then((response)=>{
//             console.log(response.data)
//             const data=response.data
//           // setExpiryStatus(response.data)
//             setProducts((prev)=>{
//                 const exists=prev.find((ele)=>ele.productExpiry._id===data.productExpiry
// ._id)
//                 if(exists)return prev
//                 return[...prev,data]
//             })
//         })
//         .catch((err)=>{
//             console.log(err)
//         })
//     },[SavedId,setProducts])
    

    
    
//     return(
//         <div>
//             <h2>Expiry Status</h2>
//             <div>
//                 <table border="1">
//                     <thead>
//                          <tr>
//                         <th>status</th>
//                         <th>Product Name</th>
//                         <th>category</th>
//                         <th>Expiry Date</th>
//                         <th>colour</th>
                        
//                     </tr>
//                     </thead>
//                    <tbody>
//                     {Products.map((item) => {
//             const { productExpiry, expiredProduct } = item;
//             const isExpired = expiredProduct || new Date(productExpiry.ExpiryDate) < new Date();
//             return (
//               <tr key={productExpiry._id
// }>
//                 <td>{isExpired ? "Expired" : "Valid"}</td>
//                 <td>{productExpiry.ProductName}</td>
//                 <td>{productExpiry.Category}</td>
//                 <td>{new Date(productExpiry.ExpiryDate).toLocaleDateString()}</td>
//                 <td style={{ color: isExpired ? "red" : "green", fontWeight: "bold" }}>
//                   {isExpired ? "Expired" : "Valid"}
//                 </td>
//               </tr>
//             );
//           })}
//                    </tbody>
                    
//                 </table>
//             </div>
//         </div>
//     )
// }
import { useEffect, useState } from "react"
import axios from "axios"
export default function ExpiryStatus(){
    const[List,setList]=useState([])
    const[filter,setFilter]=useState("all")
    useEffect(()=>{
        axios.get(`http://localhost:4000/api/listproduct`)
        .then((response)=>{
            console.log(response.data)
            setList(response.data)
        })
        .catch((err)=>{
            console.log(err)
        })

    },[])
    const FilteredProducts=List.filter((productItem)=>{
        if(filter==="expired"){
            return productItem.expiredProduct==false

        }
        if(filter==="valid"){
             return productItem.expiredProduct==true

        }
        else{
        return true
        }
      
    })
    return(
        <div style={{padding:"20px"}}>
            <h1> Expiry status</h1>
            <div>
                <div style={{marginBottom:"10px"}} >
                    <button onClick={()=>setFilter("all")}>All</button>
                     <button onClick={()=>setFilter("expired")}>Valid</button>
                      <button onClick={()=>setFilter("valid")}>Expired</button>
                    </div>
                <table border="1">
                    <thead>
                        <tr>
                            <td>Product Name</td>
                            <td>category</td>
                            <td>Quantity</td>
                            <td>Expiry Date</td>
                            <td>colour indicate</td>
                            <td>Expiry status</td>
                            <td>suggested Discount(%)</td>
                        </tr>
                    </thead>
                    <tbody>
                        {FilteredProducts.length>0?(
                       FilteredProducts.map((item,index)=>{
                        const{productExpiry,expiredProduct,Status,SuggestedDiscount}=item
                        
                        return(
                        <tr key={index}>
                            <td>{productExpiry.ProductName}</td>
                            <td>{productExpiry.Category}</td>
                             <td>{productExpiry.Quantity}</td>
                              <td>{new Date(productExpiry.ExpiryDate).toLocaleDateString()}</td>
                              <td style={{color:expiredProduct?"red":"green",fontWeight:"bold"}}>{expiredProduct?"expired":"valid"}</td>
                              <td>{Status}</td>
                            
                            <td>{SuggestedDiscount||0}</td>
                            

                        </tr>
                        )
                    })
                ):(
                    <tr>
                        <td colSpan="6" style={{textAlign:"center"}}>No products to display</td>
                    </tr>
                )}
                
                    
            
                    
                
                    
                       
                    </tbody>
                </table>
            </div>
        </div>
    )
}






