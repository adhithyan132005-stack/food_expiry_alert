import{Scanner} from "@yudiel/react-qr-scanner"
 export default function BarcodeScanner({onDetected}){
    return(
        <div>
            <h2>scan product barcode</h2>
            <Scanner onScan={(codes)=>{
                if(codes && codes.length>0){
                    const barcodevalue=codes[0]?.rawValue
                    if(barcodevalue){
                        onDetected(barcodevalue)
                    }
                }

            }}
            onError={(err)=>console.error("camera error:",err)}/>
        </div>
    )

}