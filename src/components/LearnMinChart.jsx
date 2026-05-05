import React from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
const LearnMinChart = () => {
    const Minchart=[

        {
            name:"PAGE 1",
            money:6000,
            loction:"2808"
        },
           {
            name:"PAGE 2",
            money:900,
            loction:"1098"
        },   {
            name:"PAGE3",
            money:770,
            loction:"108"
        },
           {
            name:"PAGE 4",
            money:1000,
            loction:"1908"
        }
    ]
  return (
    <div style={{backgroundColor:"aqua"}}>
             <h1>learn MIN CHART</h1>
             <ResponsiveContainer width="100%" aspect={2}style={{paddingTop:"30px"}}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-3)"/>
               <BarChart data={Minchart } >
               <XAxis dataKey="name" interval={'preserveStartEnd'} stroke='red'/>
               <YAxis/>
               <Bar dataKey="money"fill="#8884d8" stroke='red'  />
               <Bar dataKey="loction" fill="yellow"stroke='yellow'/>
           
               <Legend/> 
               <Tooltip  contentStyle={{color:"green",backgroundColor:"red",borderRadius:"30px"}}/>
               </BarChart>
             </ResponsiveContainer>
           </div>
  )
  }


export default LearnMinChart
