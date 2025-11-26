import React, { useEffect, useState } from 'react';
import { getDashboard } from '../../api/admin.api';
import { PieChart, Pie, Tooltip } from 'recharts';

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  useEffect(()=> {
    (async ()=> {
      const res = await getDashboard('thisMonth');
      setData(res.data);
    })();
  }, []);
  if(!data) return null;
  return (
    <div>
      <h2>Total Revenue: {data.totalRevenue}</h2>
      <h3>Total Customers: {data.totalCustomers}</h3>
      <h3>Total Products: {data.totalProducts}</h3>
      <PieChart width={400} height={200}>
        <Pie dataKey="total_sold" data={data.topProducts} nameKey="name" cx="50%" cy="50%" outerRadius={60} fill="#8884d8" />
        <Tooltip/>
      </PieChart>
    </div>
  );
}
