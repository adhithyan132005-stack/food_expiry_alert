// import { useEffect } from "react"
// import { useState } from "react"
// import RiskTable from "./RiskTableDashboard"
// import axios from "axios"
// import CategoryChart from "./categorychartDasboard"

// export default function Dashboard(){
//     const[data,setData]=useState(null)
//     useEffect(()=>{
//         axios.get("http://localhost:4000/api/dashboard")
//         .then((response)=>{
//             console.log(response.data)
//             setData(response.data)
//         })
//         .catch((err)=>{
//             console.log(err)
//         })

//     },[])
//     if(!data){
//         return <div>loading...</div>
//     }
//     return(
//         <div>
//             <h1> Expiry Risk dashboard</h1>
//             <h2>Total near Expiry :{data.totalNearExpiry}</h2>
//             <RiskTable stats={data.categoryStatus}/>
//             <CategoryChart stats={data.categoryStatus ?? {}}/>            
//         </div>
//     )
// }

import { useEffect, useState } from "react"
import axios from "axios"
import RiskTable from "./RiskTableDashboard"
import CategoryChart from "./categorychartDasboard"

import "./App.css";
export default function Dashboard() {
  const [data, setData] = useState(null)
  const userName = localStorage.getItem("userName") 

  useEffect(() => {
    axios.get("http://localhost:4000/api/dashboard")
      .then((response) => setData(response.data))
      .catch((err) => console.log(err))
  }, [])

  if (!data) return <div className="dashboard-wrapper">Loading...</div>

  return (
    <div className="dashboard-wrapper">
    
      <h1 className="dashboard-welcome">Welcome, <span>{userName ? userName:"user"}</span></h1>

    
      <div className="dashboard-tiles">
        <div className="tile tile‑primary">
          📦 Total Near Expiry: <strong>{data.totalNearExpiry}</strong>
        </div>
        <div className="tile tile‑danger">
          ⚠ High Risk Items: <strong>{}</strong>
        </div>
        <div className="tile tile‑safe">
          🟢 Low Risk Items: <strong>{}</strong>
        </div>
      </div>

    
      <div className="dashboard-content">
        <div className="table-card">
          <h3>Category Risk Table</h3>
          <RiskTable stats={data.categoryStatus} />
        </div>
        <div className="chart-card">
          <h3>Expiry Risk Chart</h3>
          <CategoryChart stats={data.categoryStatus ?? {}} />
        </div>
      </div>
    </div>
  )
}