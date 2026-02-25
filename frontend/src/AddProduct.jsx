// import { useContext, useState } from "react"
// import axios from "axios"
// import{ProductContext} from "./ProductContext"

// export default function AddProduct(){
//     const[Form,setForm]=useState({
//         ProductName:"",
//         Category:"",
//         ExpiryDate:"",
//         Quantity:"",
//         Price:"",
//         Discount:0
//     })
//     const{setSavedId}=useContext(ProductContext)
//     const{setProducts}=useContext(ProductContext)
//     const handleSubmit=(e)=>{
//         e.preventDefault()
//         axios.post('http://localhost:4000/api/product',Form)
//         .then((response)=>{
//             console.log(response.data)
//             setSavedId(response.data._id)
//             setProducts(prev=>[...prev,{productExpiry:response.data,expiredProduct
// :false}])
//         })
//         .catch((err)=>{
//             console.log(err)
//         })
        
//         console.log(Form)
        
//     }
    


//     return(
//         <div>
//             <h1>Add your product</h1>
//             <form onSubmit={handleSubmit}>
//                 <label>Product Name : </label><input style={{marginLeft:"10px"}} type="text"
//                 value={Form.ProductName}
//                 onChange={(e)=>{
//                 setForm({...Form ,ProductName:e.target.value})}}
//                 placeholder="Enter the product name"/><br/>
//                 <label> Category : </label><select style={{marginLeft:"43px"}}
//                 value={Form.Category}
//                 onChange={(e)=>setForm({...Form,Category:e.target.value})}
            
//             >
//                 <option value="">select</option>
//                 <option value="vegetables">vegetables</option>
//                 <option value="diary">diary</option>
//                 <option value="meat">meat</option>
//                 <option value="snack">snack</option>
//             </select><br/>
//             <label>Expiry Date : </label><input style={{marginLeft:"23px"}}  type="date"
//               value={Form.ExpiryDate}
//              onChange={(e)=>{
//                 setForm({...Form ,ExpiryDate:e.target.value})}}
//                 placeholder="Enter the Expiry Date"
//             /><br/>
//             <label>Quantity : </label><input style={{marginLeft:"45px"}}type="number"
//              onChange={(e)=>{
//                 setForm({...Form ,Quantity:e.target.value})}}
//                 placeholder="Enter the Quantity"/><br/>
//             <label>price : </label><input style={{marginLeft:"68px"}}type="number"
//             value={Form.Price}
//              onChange={(e)=>{
//                 setForm({...Form ,Price:e.target.value})}}
//                 placeholder="Enter the Price"/><br/>
//             <label>Discount : </label><input style={{marginLeft:"42px"}}type="number"
//             value={Form.Discount}
//              onChange={(e)=>{
//                 setForm({...Form ,Discount:e.target.value})}}
//                 placeholder="Enter the Discount"/><br/>
//             <input style={{marginLeft:"150px"}} type="submit"/>    
//             </form>
//              {/* {SavedId && <p>Saved Product ID: {SavedId}</p>} */}
             
//              {/* {SavedId && <ExpiryStatus id={SavedId}/>} */}
             
              
//         </div>
//     )
// }

import { useContext, useState } from "react";
import axios from "axios";
import { ProductContext } from "./ProductContext";
import "./App.css";
export default function AddProduct() {
  const [Form, setForm] = useState({
    ProductName: "",
    Category: "",
    BatchNumber:"",
    ExpiryDate: "",
    Quantity: "",
    Price: "",
    Discount: 0,
  });

  const { setSavedId, setProducts } = useContext(ProductContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:4000/api/product", Form)
      .then((response) => {
        console.log(response.data);
        setSavedId(response.data._id);
        setProducts((prev) => [
          ...prev,
          { productExpiry: response.data, expiredProduct: false },
        ]);
      })
      .catch((err) => {
        console.log(err);
      });

    console.log(Form);
  };

  return (
    <div className="add-product-container">
      <h1>Add Your Product</h1>
      <form onSubmit={handleSubmit} className="add-product-form">
        <div className="form-group">
          <label>Product Name</label>
          <input
            type="text"
            value={Form.ProductName}
            onChange={(e) => setForm({ ...Form, ProductName: e.target.value })}
            placeholder="Enter product name"
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            value={Form.Category}
            onChange={(e) => setForm({ ...Form, Category: e.target.value })}
          >
            <option value="">Select</option>
            <option value="vegetables">Vegetables</option>
            <option value="diary">Dairy</option>
            <option value="meat">Meat</option>
            <option value="snack">Snack</option>
          </select>
        </div>

        <div className="form-group">
          <label>Expiry Date</label>
          <input
            type="date"
            value={Form.ExpiryDate}
            onChange={(e) => setForm({ ...Form, ExpiryDate: e.target.value })}
          />
        </div>
         <div className="form-group">
          <label>Batch Number</label>
          <input
            type="Number"
            value={Form.BatchNumber}
            onChange={(e) => setForm({ ...Form, BatchNumber: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Quantity</label>
          <input
            type="number"
            value={Form.Quantity}
            onChange={(e) => setForm({ ...Form, Quantity: e.target.value })}
            placeholder="Enter quantity"
          />
        </div>

        <div className="form-group">
          <label>Price</label>
          <input
            type="number"
            value={Form.Price}
            onChange={(e) => setForm({ ...Form, Price: e.target.value })}
            placeholder="Enter price"
          />
        </div>

        <div className="form-group">
          <label>Discount</label>
          <input
            type="number"
            value={Form.Discount}
            onChange={(e) => setForm({ ...Form, Discount: e.target.value })}
            placeholder="Enter discount"
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Product
        </button>
      </form>
    </div>
  );
}
