import { useState } from "react";
import { useEffect } from "react";
import { data } from "react-router-dom";
import{ io }from "socket.io-client"
const socket=io("http://localhost:4000",{
    transports:["websocket","polling"]
})

function NotificationListener(){
    const[notifications,setNotifications]=useState(()=>{
        const save=localStorage.getItem("notifications")
        return save?JSON.parse(save):[]
    })
    useEffect(()=>{
        socket.on("expiryNotification",(data)=>{
            console.log("Frontend received:", data.message)
            setNotifications((prev)=>{
                const updated=[...prev,data.message]
                localStorage.setItem("notifications",JSON.stringify(updated))
                return updated
            })
        return()=>socket.off("expiryNotification")
    },[])
    
})
const removeNotification=(idx)=>{
    setNotifications((prev)=>{
        const updated=prev.filter((_,i)=>i!==idx)
        localStorage.setItem("notifications",JSON.stringify(updated))
        return updated
    })
}
return(
   <div className="notif-container">
    {notifications.map((ele,index)=>{
        return(
        <div key ={index}className="notif-card"
        style={{
              background: "#ffddd",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
              boxShadow: "0 0 5px gray",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}>
            <span className="notif-text">{ele}
                <button  style={{
                border: "none",
                background: "transparent",
                fontSize: "16px",
                cursor: "pointer",
              }}
                className="notif-close"
                onClick={()=>removeNotification(index)}> ×</button>
            </span>
        </div>
        )
    })}

   </div>
)
}

export default NotificationListener;