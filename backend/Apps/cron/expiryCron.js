const cron=require("node-cron")
const{Product}=require("../Model/product-model")
const sendEmail=require("../utils/sendEmail")
const {getIO}=require("../../socket")

cron.schedule("05 20 * * *",async()=>{
    console.log("Running expiry check...")

    const todayDate=new Date()
    const alertSchedule=[15,7,3,1]
    const msperday=1000*60*60*24
    
    try{
        const products=await Product.find({});
        for(const ele of products){
           if(!ele.ExpiryDate) continue
           const expiry=new Date(ele.ExpiryDate)
           if(isNaN(expiry))continue
           const expirystart=new Date(expiry.getFullYear(),expiry.getMonth(),expiry.getDate())
            const daysLeft=Math.ceil((expirystart-todayDate)/msperday)
            if(alertSchedule.includes(daysLeft)){
                const message=`${ele.ProductName}-${ele.Quantity} units-${daysLeft} days left until expiry`
                console.log(`Alert=>${process.env.EMAIL_USER}:${message}`)
                try{await sendEmail(ele.userEmail,"Expiry Alert",message)}
                catch(err){
                    console.log("email send error:",err)
                }
                const io=getIO()
                io.emit("expiryNotification",{
                    productId:ele._id,
                    message,
                    daysLeft
                })
                console.log("socket notification sent:",message)
            }
        }

    }catch(err){
        console.log(err)
        return res.status(500).json({error:"something went wrong.."})

    }
})