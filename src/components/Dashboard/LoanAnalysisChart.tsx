import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { dashboardAPI, LoanAnalysis } from '../services/api';

const LoanAnalysisChart: React.FC = () => {
  const [loanData, setLoanData] = useState<LoanAnalysis[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLoanData();
  }, []);

  const fetchLoanData = async () => {
    try {
      const response = await dashboardAPI.getLoanAnalysis();
      setLoanData(response.data as LoanAnalysis[]);
    } catch (error) {
      console.error('Error fetching loan data:', error);
    } finally {
      setLoading(false);
    }
  };

  const chartData = loanData.map(loan => ({
    name: loan.loanType,
    Amount: loan.amount / 1000,
    Outstanding: loan.outstanding / 1000,
    Interest: loan.interestRate,
  }));

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Loan Analysis
        </Typography>
        <Box sx={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Amount" fill="#8884d8" name="Total Amount (K)" />
              <Bar dataKey="Outstanding" fill="#82ca9d" name="Outstanding (K)" />
              <Bar dataKey="Interest" fill="#ffc658" name="Interest Rate (%)" />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
};

export default LoanAnalysisChart;