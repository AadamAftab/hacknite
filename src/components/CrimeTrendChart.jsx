import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

const data = [
 { time: "6PM", crimes: 4 },
 { time: "8PM", crimes: 7 },
 { time: "10PM", crimes: 12 },
 { time: "12AM", crimes: 18 },
 { time: "2AM", crimes: 9 }
]

function CrimeTrendChart() {
 return (
  <ResponsiveContainer width="100%" height={150}>
   <LineChart data={data}>
     <XAxis dataKey="time" stroke="#888"/>
     <YAxis stroke="#888"/>
     <Tooltip/>
     <Line type="monotone" dataKey="crimes" stroke="#ef4444"/>
   </LineChart>
  </ResponsiveContainer>
 )
}

export default CrimeTrendChart