const {Product,getStatus}=require("../Model/product-model")
const Productcltr={}
Productcltr.create=async(req,res)=>{
    const body=req.body;
    try{
       
        const products=new Product(body)
        products.changeExpiryDate()
        await products.save()
        return res.status(201).json(products)
    }
    catch(err){
        console.log(err)
        return res.status(500).json({error:"something went wrong..!"})
    }

}
Productcltr.Expirycheck=async(req,res)=>{
    const {id}=req.params
    try{
        const productExpiry=await Product.findById(id)
        if(productExpiry.isExpired()){
            console.log("product is expired")
        }else{
            console.log("product is valid")
        }
        if(!productExpiry){
            return res.status(400).json({error:"product not found"})
        }
        const expiredProduct=productExpiry.isExpired()
        res.json({productExpiry,expiredProduct})

      }catch(err){
        console.log(err)
        res.status(500).json({error:"something went wrong"})

    }
}
Productcltr.ProductStatus=async(req,res)=>{
    const id=req.params.id;
    try{
        const productStatus=await Product.findById(id)
        if(!productStatus){
            return res.status(404).json({error:"product is not found"})

        }
        productStatus.Status=getStatus(productStatus)
        await productStatus.save()
        res.status(200).json(productStatus)
    }catch(err){
        res.status(500).json({error:"something went wrong"})
    }
}
Productcltr.List=async(req,res)=>{
    try{
        const listProduct=await Product.find()
        const ProductwithStatus=listProduct.map(Product=>{
        
            Product.changeExpiryDate()
            return{
            productExpiry:Product,
            expiredProduct:new Date(Product.ExpiryDate)<new Date(),
            Status:getStatus(Product),
            SuggestedDiscount:Product.SuggestedDiscount

            }

        })
        res.json(ProductwithStatus)
    }catch(err){
        return res.status(500).json({error:"something went wrong"})
    }
}


Productcltr.singleProduct=async(req,res)=>{
    const id=req.params.id;
    const body=req.body
    try{
        const products=await Product.findById(id)
        if(!products){
            return res.status(404).json({error:"product not found"})
        }
        products.changeExpiryDate()
        
        if(body.finalDiscount !==undefined){
            products.finalDiscount=body.finalDiscount
        }
        await products.save()
        res.json(products)

    }catch(err){
        res.status(500).json({error:"something went wrong"})

    }
}

Productcltr.scan=async(req,res)=>{
    const{barcode}=req.body
    try{
    const products=await Product.findOne({BatchNumber:barcode})
    if(!products){
        return res.status(200).json({allowed:false,message:"product not found"})

    }
    products.changeExpiryDate()
    await products.save()
    if(products.Status==="Expired"){
        return res.json({
            allowed:false,message:"cannot sell expired product",products
        })
    }
    res.json({ allowed:true,message:"product allowed",products})

    }catch(err){
        res.status(500).json({error:"something went wrong"})
    }
}

Productcltr.ExpiryLevel=async(req,res)=>{
    try{
        const products=await Product.find()
        const nearExpiryProduct=products.filter((ele)=>{
            const remainingDays=ele.getDaysLeft()
            return typeof remainingDays==='number'&& remainingDays<=7
        })
    const totalNearExpiry=nearExpiryProduct.length
    const categoryStatus={}
    products.forEach((ele)=>{
        const cat=ele.Category||"unknown"
        const risk=ele.getRiskLevel()
        if(!categoryStatus[cat]){
            categoryStatus[cat]={
                total:0,
                risk:{
                    high:0,
                    medium:0,
                    low:0
                }
            }
        }
        if(risk!=="none"){
            categoryStatus[cat].total+=1
            categoryStatus[cat].risk[risk]+=1
        }
    })
    res.json({
        totalNearExpiry,categoryStatus
    })
    }catch(err){
        console.log(err)
        res.status(500).json({error:"something went wrong"})
    }
}
Productcltr.search=async(req,res)=>{
    try{
        const{search,category,expiryStatus,remainingDays}=req.query
        const filters={}
        if(search){
            filters.ProductName={$regex:search,$options:"i"}
        }
        if(category){
            filters.Category=category
        }
        const now=new Date()
        if(expiryStatus==="expired"){
            filters.ExpiryDate={$lt:now}

        }else if(expiryStatus==="soon"){
            const days=parseInt(remainingDays)||7
             const entry=new Date(now.getTime()+days*24*60*60*1000)
             filters.ExpiryDate={$gte:now,$lte:entry}
        }else if(expiryStatus==="safe"){
            filters.ExpiryDate={$gt:now}
        }
        const products=await Product.find(filters).sort({ExpiryDate:1})
        return res.json({success:true,data:products})
    }catch(err){
        console.log(err)
        return res.status(500).json({error:"something went wrong"})
    }
}
module.exports=Productcltr
 