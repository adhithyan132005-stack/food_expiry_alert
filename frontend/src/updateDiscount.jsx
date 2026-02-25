import { useState } from "react"
export default function UpdateDiscount({id}){
    const[discount,setDiscount]=useState("")
    const handlesubmit=(e)=>{
        e.preventDefault()
        axios.patch(`http://localhost:4000/api/product/${id}`,{
            finalDiscount:discount
        })
        .then((response)=>{
            console.log(response.data)
            alert("discount updated...!!")
        })
        .catch((err)=>{
            console.log(err)
        })
    }

    return(
        <div>
            <label>Enter the number for apply to discount</label>
            <input type="number"
            placeholder="Enter new discount"
            value={discount}
            onChange={e=>{setDiscount(e.target.value)}}/>
            <button onClick={handlesubmit}>Update Discount</button>

        </div>
    )
}