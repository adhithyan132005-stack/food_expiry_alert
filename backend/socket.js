const {Server}=require("socket.io");
const { findById } = require("./Apps/Model/user-model");
let io;
function initSocket(server){
    io=new Server(server,{
    cors:{origin:"http://localhost:5173",
    methods:["GET","POST"]
    }
})
return io;


}

function getIO(){
    if(!io){
        throw new Error("socket is not initialized yet")
    }
    return io
}
module.exports={initSocket,getIO}
 