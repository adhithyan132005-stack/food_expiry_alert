require('dotenv').config();
const{initSocket}=require("./socket")
require("./Apps/cron/expiryCron")
const cors=require('cors');
const AuthenticateUser=require("./Apps/Middleware/user-authenticate")
const AuthorizeUser=require("./Apps/Middleware/user-authorize")
const Usercltr=require("./Apps/Controller/user-controller")
const Productcltr=require("./Apps/Controller/Product-controller")
const configureDB=require("./config/db")
const express=require('express');
const http=require('http')
const{Server}=require("socket.io")
const port=4000;


const app=express();
const server=http.createServer(app)
const io=initSocket(server)

io.on("connection",(socket)=>{
    console.log("client connected:",socket.id)
socket.on("disconnect",()=>{
    console.log("client disconnected:",socket.id)

})
})
app.use(cors())
app.use(express.json());

configureDB();
app.post("/api/product/scan",Productcltr.scan)


app.post("/api/users",Usercltr.Register)
app.post("/api/login",Usercltr.Login)
app.get("/api/account",AuthenticateUser,Usercltr.Account)

app.post("/api/product",Productcltr.create)
app.get("/api/product/:id",Productcltr.Expirycheck)
app.put("/api/getstatus/:id",Productcltr.ProductStatus)
app.get("/api/listproduct",Productcltr.List)

app.get("/api/product/:id",Productcltr.singleProduct)
app.patch("/api/product/:id",Productcltr.singleProduct)

app.get("/api/dashboard",Productcltr.ExpiryLevel)

app.get("/api/search",Productcltr.search)

server.listen(port,()=>{
  
    console.log(`food expiry server is running on port number ${port}`)
})
  

