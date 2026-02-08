import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { Savings, TrendingUp, AccountBalance, Percent } from '@mui/icons-material';
import { dashboardAPI, DepositAnalysis as DepositAnalysisType } from './services/api';

const DepositAnalysisPage: React.FC = () => {
  const [depositData, setDepositData] = useState<DepositAnalysisType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDepositData();
  }, []);

  const fetchDepositData = async () => {
    try {
      const response = await dashboardAPI.getDepositAnalysis();
      setDepositData(response.data as DepositAnalysisType[]);
    } catch (error) {
      console.error('Error fetching deposit data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Typography>Loading deposit data...</Typography>;
  }

  // Prepare chart data
  const pieData = depositData.map(deposit => ({
    name: deposit.accountType,
    value: deposit.balance,
  }));

  const barChartData = depositData.map(deposit => ({
    name: deposit.accountType,
    Balance: deposit.balance / 1000, // Convert to thousands
    Growth: deposit.monthlyGrowth,
    Interest: deposit.interestRate,
  }));

  const monthlyData = depositData.map(deposit => ({
    month: `Month ${deposit.month}`,
    balance: deposit.balance,
    growth: deposit.monthlyGrowth,
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  // Calculate totals
  const totalDeposits = depositData.reduce((sum, deposit) => sum + deposit.balance, 0);
  const avgInterestRate = depositData.reduce((sum, deposit) => sum + deposit.interestRate, 0) / depositData.length;
  const avgGrowth = depositData.reduce((sum, deposit) => sum + deposit.monthlyGrowth, 0) / depositData.length;

  return (
    <Container maxWidth="xl">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Deposit Analysis Dashboard
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Comprehensive analysis of deposit accounts and performance metrics
        </Typography>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Savings sx={{ color: '#4caf50', mr: 2 }} />
                <Typography variant="h6">Total Deposits</Typography>
              </Box>
              <Typography variant="h4">
                ${(totalDeposits / 1000000).toFixed(2)}M
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Percent sx={{ color: '#2196f3', mr: 2 }} />
                <Typography variant="h6">Avg Interest Rate</Typography>
              </Box>
              <Typography variant="h4">{avgInterestRate.toFixed(2)}%</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <TrendingUp sx={{ color: '#ff9800', mr: 2 }} />
                <Typography variant="h6">Avg Monthly Growth</Typography>
              </Box>
              <Typography variant="h4">{avgGrowth.toFixed(2)}%</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <AccountBalance sx={{ color: '#9c27b0', mr: 2 }} />
                <Typography variant="h6">Account Types</Typography>
              </Box>
              <Typography variant="h4">{depositData.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={3}>
        {/* Pie Chart - Deposit Distribution */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Deposit Distribution by Account Type
            </Typography>
            <Box sx={{ height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(1)}%`}
                    outerRadius={150}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Bar Chart - Detailed Comparison */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Account Comparison
            </Typography>
            <Box sx={{ height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="Balance" fill="#8884d8" name="Balance (K)" />
                  <Bar yAxisId="right" dataKey="Interest" fill="#82ca9d" name="Interest Rate (%)" />
                  <Bar yAxisId="right" dataKey="Growth" fill="#ffc658" name="Monthly Growth (%)" />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Line Chart - Monthly Trend */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Monthly Deposit Growth Trend
            </Typography>
            <Box sx={{ height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="balance"
                    stroke="#8884d8"
                    activeDot={{ r: 8 }}
                    name="Balance"
                  />
                  <Line
                    type="monotone"
                    dataKey="growth"
                    stroke="#82ca9d"
                    name="Growth Rate (%)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Data Table */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Detailed Deposit Information
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Account Type</TableCell>
                    <TableCell align="right">Balance</TableCell>
                    <TableCell align="right">Interest Rate</TableCell>
                    <TableCell align="right">Monthly Growth</TableCell>
                    <TableCell align="right">Month</TableCell>
                    <TableCell align="right">Projected Value (1 Year)</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {depositData.map((deposit, index) => {
                    const projectedValue = deposit.balance * Math.pow(1 + deposit.monthlyGrowth / 100, 12);
                    return (
                      <TableRow key={index}>
                        <TableCell>{deposit.accountType}</TableCell>
                        <TableCell align="right">${deposit.balance.toLocaleString()}</TableCell>
                        <TableCell align="right">{deposit.interestRate}%</TableCell>
                        <TableCell align="right">{deposit.monthlyGrowth}%</TableCell>
                        <TableCell align="right">{deposit.month}</TableCell>
                        <TableCell align="right">${projectedValue.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default DepositAnalysisPage;