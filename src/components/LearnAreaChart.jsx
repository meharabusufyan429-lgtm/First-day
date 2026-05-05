import React from 'react'
import { Area, AreaChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const LearnAreaChart = () => {
    const Areadata=[
        {
            name:"LAHORE",
            money:6000,
            loction:"2808"
        },
           {
            name:"MORE KHUNDA",
            money:900,
            loction:"1008"
        },   {
            name:"MANGA",
            money:7070,
            loction:"108"
        },
           {
            name:"SIND",
            money:4790,
            loction:"1808"
        }
    ]
  return (
    <div style={{backgroundColor:"aqua"}}>
      <h1>learn BAR CHART</h1>
      <ResponsiveContainer width="100%" aspect={3}style={{paddingTop:"30px"}}>
        <AreaChart data={Areadata}>
        <XAxis dataKey="name" interval={'preserveStartEnd'} stroke='black'/>
        <YAxis/>
        <Area dataKey="money" activeDot={{r:10}} stroke='black'/>
        <Area dataKey="loction"activeDot={{r:10}} stroke='white'/>
    
        <Legend/> 
        <Tooltip  contentStyle={{color:"green",backgroundColor:"red",borderRadius:"30px"}}/>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default LearnAreaChart
