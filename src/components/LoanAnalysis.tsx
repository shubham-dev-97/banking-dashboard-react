import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface LoanData {
  month: string;
  loanAmount: number;
  interest: number;
}

const LoanAnalysis: React.FC = () => {
  const [data, setData] = useState<LoanData[]>([]);

  useEffect(() => {
    fetch('https://localhost:7009/api/dashboard/loans')
      .then(response => response.json())
      .then(data => setData(data));
  }, []);

  return (
    <div>
      <h2>Loan Analysis</h2>
      <LineChart width={800} height={400} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="loanAmount" stroke="#8884d8" />
        <Line type="monotone" dataKey="interest" stroke="#82ca9d" />
      </LineChart>
    </div>
  );
};

export default LoanAnalysis;