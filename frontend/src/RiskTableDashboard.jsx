export default function RiskTable({stats}){
    return(
        <table border="1">
        <thead>
        <tr>
        <th>category</th>
        <th>Total</th>
        <th>High Risk</th>
        <th>Medium Risk</th>
        <th>Low Risk</th>
        </tr>
        </thead>
        <tbody>
        {Object.keys(stats).map((cat)=>(
            <tr key={cat}>
                <td>{cat}</td>
                <td>{stats[cat].total}</td>
                <td style ={{color:"red"}}>{stats[cat].risk.high}</td>
                 <td style ={{color:"orange"}}>{stats[cat].risk.medium}</td>
                  <td style ={{color:"green"}}>{stats[cat].risk.low}</td>
            </tr>
        ))}</tbody>
        </table>
    )
}
