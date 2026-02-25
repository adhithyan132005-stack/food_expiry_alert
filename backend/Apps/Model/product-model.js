const mongoose=require('mongoose');
const{Schema,model}= mongoose;
const ProductSchema=new Schema({
    ProductName:String,
    BatchNumber:Number,
    Category:{
    type:String,
    enum:["vegetables","diary","meat","snack"]},
    ExpiryDate:Date,
    Quantity:Number,
    Price:Number,
    DiscountedPrice:{
        type:Number,
        default:0

    },
    SuggestedDiscount:{
        type:Number,
        default:0
    },
    finalDiscount:{
        type:Number,
        default:0
    },
    Status:{
        type:String,
        default:"safe"
    }
},{timestamps:true})
ProductSchema.methods.isExpired=function(){
    if(!this.ExpiryDate){
        return false;
    }else{
        return new Date()>this.ExpiryDate
    }

}
ProductSchema.methods.getRiskLevel=function(){
    const remainingDays=this.getDaysLeft()
    if(remainingDays==false){
        return "none"
    }
     else if(remainingDays<=3){
        return "high"
    }
     else if(remainingDays<=7){
        return "medium"
    }
    else{
        return "low"
    }
}
ProductSchema.methods.getDaysLeft=function(){
    if(!this.ExpiryDate){
        return false
    }else{
        const today=new Date()
        const msperday=1000*60*60*24
        return Math.ceil((this.ExpiryDate-today)/msperday)

    }
}
ProductSchema.methods.changeExpiryDate=function(){
    const remainingDays=this.getDaysLeft()
    if(remainingDays===false){
        this.Status="No Expiry"
        this.SuggestedDiscount=0
        this.finalDiscount=0
        this.DiscountedPrice=this.Price
        return;
    
    }
    this.Status=getStatus(this)
    this.SuggestedDiscount=getSuggestedDiscount(remainingDays)
     if(!this.finalDiscount||this.finalDiscount===0){
        this.finalDiscount=this.SuggestedDiscount
     }
     if(this.finalDiscount>0){
        const discountAmount=(this.Price*this.finalDiscount)/100;
        this.DiscountedPrice=this.Price-discountAmount
     }else{
        this.DiscountedPrice=this.Price
     }
    }


function getStatus(Product){
    if(!Product.ExpiryDate){
        return "No Expiry"
    }
    const todayDate=new Date();
    const vary=Math.ceil((Product.ExpiryDate-todayDate)/(1000*60*60*24))
    if(vary<=0){
        return "Expired"
    }
    if(vary<=1){
        return "Expiring soon (1 day)"
    }
    if(vary<=3){
        return "Expiring soon(3 days)"
    }
    if(vary<=7){
        return "near expiry (7 days)"
    }else{
        return "safe"
    }

    }
    function getSuggestedDiscount(daysleft){
        if(daysleft<=1)return 50
        if(daysleft<=3)return 30
        if(daysleft<=7)return 10
        return 0
    }
    

const Product=model("product",ProductSchema)
module.exports={Product,getStatus}
