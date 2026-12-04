import {useEffect, useState} from 'react';
import {loadSales, type Sale} from './sales.tsx';
import BarChart from './Barchart.tsx';
import  totalRevenue,{salesBy}  from './calculations.tsx';



function App(){
  const [sales,setSales]=useState<Sale[]>([]);
  const total=totalRevenue(sales);
  const byRegion=salesBy(sales,"region")

  useEffect(()=>{
    loadSales().then((data)=>{
      console.log("loadSales",data);
      setSales(data);
    })
  },[])
  return(
    <main>
      <h1>Sales Dashboard</h1>
      <p>{sales.length} sales loaded</p>
      <p>total revenue: {total.toLocaleString()}</p>
      <BarChart data={byRegion}/>
    </main>
  )
}
export default App;