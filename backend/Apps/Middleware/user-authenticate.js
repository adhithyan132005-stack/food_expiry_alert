const jwt=require('jsonwebtoken')
const AuthenticateUser=(req,res,next)=>{
    const token=req.headers['authorization'];
if(!token){
    res.status(401).json({error:'token not provided..'})
}try{
    const tokendata=jwt.verify(token,process.env.JWT_SECRET)
    req.userId=tokendata.userId
    next()

}catch(err){
    console.log(err)
    return res.status(401).json({error:err.message})

}

}
module.exports=AuthenticateUser
