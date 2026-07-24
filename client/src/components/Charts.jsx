import React from "react";

import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";


const data = [
  {name:"Jan", leads:20},
  {name:"Feb", leads:40},
  {name:"Mar", leads:60},
  {name:"Apr", leads:80},
  {name:"May", leads:100},
];


export default function Charts(){

return (

<div className="
bg-white
rounded-2xl
shadow
p-6
mt-8
">


<h2 className="
text-xl
font-bold
mb-5
">

Lead Growth

</h2>


<ResponsiveContainer width="100%" height={300}>

<LineChart data={data}>

<XAxis dataKey="name"/>

<YAxis/>

<Tooltip/>

<Line
type="monotone"
dataKey="leads"
stroke="#2563eb"
strokeWidth={3}
/>


</LineChart>


</ResponsiveContainer>


</div>

)

}