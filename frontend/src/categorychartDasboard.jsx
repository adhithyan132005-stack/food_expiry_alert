import{BarChart,Bar,XAxis,YAxis,Tooltip,Legend}from "recharts"
export default function CategoryChart({stats}){
    if (!stats || Object.keys(stats).length === 0) {
        return <div>No data available to show chart</div>
    }
    const charatData=Object.keys(stats).map((cat)=>({
        category:cat,
        high:stats[cat].risk.high,
         medium:stats[cat].risk.medium,
          low:stats[cat].risk.low,
    }))
    return(
        <BarChart width={600}height={300}data={charatData}>
            <XAxis dataKey="category"/>
            <YAxis/>
            <Tooltip/>
            <Legend/>
            <Bar dataKey="high"fill="red"/>
             <Bar dataKey="medium"fill="orange"/>
              <Bar dataKey="low"fill="green"/>
        </BarChart>
    )
}