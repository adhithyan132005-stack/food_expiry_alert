export default function ScanProductList({cart}){
    console.log("Current Cart:", cart);

    return(
        <div>
            <h2>cart</h2>
            
            {cart.length===0 && <p>No products added</p>}
            {cart.map((item,index)=>(
                <div key={index}>
                    <b>{item.ProductName}</b>-₹{item.DiscountedPrice}-Discount:{item.finalDiscount}%
                </div>
            ))}
        </div>
    )
}
 
// export default function ScanProductList({ cart }) {
//     // 1. Move console.log before the return
//     console.log("Current Cart:", cart);

//     return (
//         <div>
//             <h2>Cart</h2>
//             {cart.length === 0 && <p>No products added</p>}
            
//             {cart.map((item, index) => {
                
//                 return (
//                     <div key={index} style={{ marginBottom: "10px", borderBottom: "1px solid #ccc" }}>
//                         <b>{item.ProductName}</b> - 
//                         ₹{item.Price} - 
//                         Discount: {item.finalDiscount}%
//                     </div>
//                 );
//             })}
//         </div>
//     );
// }