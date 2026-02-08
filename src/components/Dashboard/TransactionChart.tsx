import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { dashboardAPI, MonthlyTransaction } from '../services/api';

const TransactionChart: React.FC = () => {
  const [transactionData, setTransactionData] = useState<MonthlyTransaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactionData();
  }, []);

  const fetchTransactionData = async () => {
    try {
      const response = await dashboardAPI.getDashboardData();
      setTransactionData((response.data as { monthlyTransactions: MonthlyTransaction[] }).monthlyTransactions);
    } catch (error) {
      console.error('Error fetching transaction data:', error);
    } finally {
      setLoading(false);
    }
  };

  const chartData = transactionData.map(transaction => ({
    ...transaction,
    Deposits: transaction.deposits / 1000,
    Withdrawals: transaction.withdrawals / 1000,
    Transfers: transaction.transfers / 1000,
  }));

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Monthly Transactions (in thousands)
        </Typography>
        <Box sx={{ height: 400 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Deposits" stroke="#8884d8" activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="Withdrawals" stroke="#82ca9d" />
              <Line type="monotone" dataKey="Transfers" stroke="#ffc658" />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TransactionChart;