import { useState } from 'react'
import LearnAreaChart from './components/LearnAreaChart'
import LearnBarChart from './components/LearnBarChart'
import LearnMinChart from './components/LearnMinChart'
import TimelineChart from './components/LearnTimeChart'
import TwoLevelPieChart from './components/piechart/PieChart'
import HalfPieChart from './components/piechart/AngelChart'
import ActivePieChart from './components/piechart/CustomActive'
import CustomLabelPie from './components/piechart/CustomLable'
import DonutChart from './components/piechart/Gap'
import GaugeChart from './components/piechart/Needles'
import FlexPieCharts from './components/piechart/FlexBox'
import GridPieCharts from './components/piechart/Geid'
import GradientPieChart from './components/piechart/Grident'
import SimpleRadarChart from './components/rander/Rander'
import SimpleRadarDomianChart from './components/rander/Domain'
import SimpleRadialBarChart from './components/rander/RandielBar'
import SimpleRadialChart from './components/rander/RandianClick'








function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   {/* <LearnAreaChart/> */}
   {/* <LearnBarChart/> */}
   {/* <LearnMinChart/> */}
    {/* <MinHeight/> */}
    {/* <TimelineChart/> */}
     {/* <TwoLevelPieChart/> */}
      {/* <HalfPieChart/> */}
      {/* <ActivePieChart/> */}
      {/* <CustomLabelPie/> */}
      {/* <DonutChart/> */}
       {/* <GaugeChart/> */}
       {/* <FlexPieCharts/> */}
       {/* <GridPieCharts/> */}
       {/* <GradientPieChart/> */}
       <SimpleRadarChart/>
       <SimpleRadarDomianChart/>
       <SimpleRadialBarChart/>
       <SimpleRadialChart/>
    </>
  )
}

export default App
