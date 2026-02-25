//import api from "./scanHelper";
import axios from "axios"

import BarcodeScanner from "./barcodeScan";
import { useState } from "react";
import ScanProductList from "./scanProductList";
export default function ScanMain(){
    const[cart,setcart]=useState([])
    const handleBarcodeDetected=async(barcode)=>{
        try{
            const response =await axios.post("http://localhost:4000/api/product/scan",{barcode})
            if(!response.data.allowed){
                alert(response.data.message||"Blocked")
                return
          }
          setcart((prev)=>[...prev,response.data.products])

    
        }catch(error){
            console.error('Scan error:',error)
                alert("Server error-try again")
        }
    }
    return (
        <div>
            <BarcodeScanner onDetected={handleBarcodeDetected}/>
            <ScanProductList cart={cart}/>
        </div>
    )
}