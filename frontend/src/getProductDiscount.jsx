import { useState } from "react";
import { useEffect } from "react";
import axios from "axios"
 
export default function ManageDiscount(){
    const[product,setProduct]=useState([])
    const[editId,seteditId]=useState(null)
    const [manualDiscount,setmanualDicount]=useState("")
    
    useEffect(()=>{
        axios.get(`http://localhost:4000/api/listproduct`)
        .then((response)=>{
            console.log(response.data)
            setProduct(response.data)
            
        })
        .catch((err)=>{
            console.log(err)
        })

    },[])
    
    const openEdit=(id,currentDiscount)=>{
        seteditId(id)
        setmanualDicount(currentDiscount)
    }

    const saveDiscount=async(id)=>{
        try{
            const response=await axios.patch(`http://localhost:4000/api/product/${id}`,{finalDiscount:manualDiscount})
            setProduct((prev)=>
                prev.map((ele)=>
                    ele.productExpiry._id===id ?{...ele,productExpiry:response.data}:ele
                )
            )
            seteditId(null)
        }catch(err){
            console.log(err);
            

        }

    }
    // if(!product){
    //     return(
    //         <div>
    //             <h2>loading...</h2>
    //         </div>
    //     )
    // }
    return(
        <div>
            <h1>All products</h1>
            
                {product.map((ele)=>{
                    const products=ele.productExpiry;
                    const{_id,ProductName,Status,SuggestedDiscount,finalDiscount,ExpiryDate}=products
                
              return(
                <div key={_id}
            style={{
              border: "1px solid #ddd",
              margin: "10px",
              padding: "10px",
              background:
                Status !== "safe" && Status !== "No Expiry"
                  ? "#ffe6e6"
                  : "#c2f8c0",
            }}>
                <h2>{ProductName}</h2>
                <p>
                    <strong>Status :</strong>{Status}
                </p>
                <p>Expiry Date: {ExpiryDate}</p>
                <p><strong>Suggested Discount:</strong> {SuggestedDiscount}</p>
                <p><strong> Final Disccount :</strong> {finalDiscount}</p>
                {editId===_id ?(
                    <div>
                        <input type="number"
                        value={manualDiscount}
                        onChange={e=>setmanualDicount(e.target.value)}
                        min="0"
                        max="100"/>
                        <button onClick={()=>saveDiscount(_id)}>save</button>
                        </div>
                ):(
                    <button onClick={()=>openEdit(_id,finalDiscount)}>Edit Discount</button>
                )}

                </div>
              )
              })}
            
            
        </div>
        
    )
}