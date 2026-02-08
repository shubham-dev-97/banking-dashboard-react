import React, { useEffect, useState } from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
  Grid,
  Alert,
  CircularProgress
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { 
  TrendingUp,
  TrendingDown,
  Savings,
  AccountBalance,
  Percent,
  ShowChart 
} from '@mui/icons-material';
import { dashboardAPI, DepositAnalysis } from '../services/api';

const DepositAnalysisChart: React.FC = () => {
  const [depositData, setDepositData] = useState<DepositAnalysis[]>([]);
  const [filteredData, setFilteredData] = useState<DepositAnalysis[]>([]);
  const [chartType, setChartType] = useState<string>('bar');
  const [timeRange, setTimeRange] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({
    totalDeposits: 0,
    avgInterestRate: 0,
    avgGrowth: 0,
    highestDeposit: 0,
    highestDepositType: '',
  });

  useEffect(() => {
    fetchDepositData();
  }, []);

  useEffect(() => {
    if (depositData.length > 0) {
      filterData();
      calculateStats();
    }
  }, [depositData, timeRange]);

  const fetchDepositData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await dashboardAPI.getDepositAnalysis();
      setDepositData(response.data as DepositAnalysis[]);
    } catch (error) {
      console.error('Error fetching deposit data:', error);
      setError('Unable to load deposit analysis data. Please check your API connection.');
      // Fallback to mock data
      setDepositData(getMockData());
    } finally {
      setLoading(false);
    }
  };

  const getMockData = (): DepositAnalysis[] => {
    return [
      { accountType: 'Savings', balance: 250000, interestRate: 2.5, monthlyGrowth: 2.1, month: 1 },
      { accountType: 'Current', balance: 500000, interestRate: 1.5, monthlyGrowth: 1.2, month: 2 },
      { accountType: 'Fixed Deposit', balance: 750000, interestRate: 5.5, monthlyGrowth: 0.8, month: 3 },
      { accountType: 'Recurring Deposit', balance: 100000, interestRate: 4.2, monthlyGrowth: 1.5, month: 4 },
      { accountType: 'Corporate', balance: 2000000, interestRate: 3.2, monthlyGrowth: 3.1, month: 5 },
      { accountType: 'High Yield', balance: 150000, interestRate: 6.8, monthlyGrowth: 2.8, month: 6 },
      { accountType: 'Student', balance: 50000, interestRate: 0.5, monthlyGrowth: 3.5, month: 7 },
      { accountType: 'Senior Citizen', balance: 300000, interestRate: 4.8, monthlyGrowth: 1.8, month: 8 },
    ];
  };

  const filterData = () => {
    let filtered = [...depositData];
    
    switch (timeRange) {
      case 'recent':
        filtered = filtered.slice(0, 4);
        break;
      case 'high':
        filtered = filtered.sort((a, b) => b.balance - a.balance).slice(0, 5);
        break;
      case 'low':
        filtered = filtered.sort((a, b) => a.balance - b.balance).slice(0, 5);
        break;
      default:
        // 'all' - use all data
        break;
    }
    
    setFilteredData(filtered);
  };

  const calculateStats = () => {
    if (depositData.length === 0) return;

    const total = depositData.reduce((sum, deposit) => sum + deposit.balance, 0);
    const avgInterest = depositData.reduce((sum, deposit) => sum + deposit.interestRate, 0) / depositData.length;
    const avgGrowth = depositData.reduce((sum, deposit) => sum + deposit.monthlyGrowth, 0) / depositData.length;
    
    const highestDeposit = Math.max(...depositData.map(d => d.balance));
    const highestDepositType = depositData.find(d => d.balance === highestDeposit)?.accountType || '';

    setStats({
      totalDeposits: total,
      avgInterestRate: avgInterest,
      avgGrowth: avgGrowth,
      highestDeposit,
      highestDepositType,
    });
  };

  const handleChartTypeChange = (event: SelectChangeEvent) => {
    setChartType(event.target.value);
  };

  const handleTimeRangeChange = (event: SelectChangeEvent) => {
    setTimeRange(event.target.value);
  };

  // Prepare chart data based on selected chart type
  const prepareChartData = () => {
    if (chartType === 'pie') {
      return filteredData.map(deposit => ({
        name: deposit.accountType,
        value: deposit.balance,
        interestRate: deposit.interestRate,
        growth: deposit.monthlyGrowth,
      }));
    } else if (chartType === 'line') {
      return filteredData.map(deposit => ({
        name: deposit.accountType,
        Balance: deposit.balance / 1000, // Convert to thousands
        'Interest Rate': deposit.interestRate,
        'Monthly Growth': deposit.monthlyGrowth,
      }));
    } else {
      // Bar chart data
      return filteredData.map(deposit => ({
        name: deposit.accountType,
        Balance: deposit.balance / 1000,
        'Interest Rate': deposit.interestRate * 10, // Scale for better visualization
        'Monthly Growth': deposit.monthlyGrowth * 10,
      }));
    }
  };

  const chartData = prepareChartData();
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d', '#ffc658', '#8dd1e1'];

  // Stats cards data
  const statCards = [
    {
      title: 'Total Deposits',
      value: `$${(stats.totalDeposits / 1000000).toFixed(2)}M`,
      icon: <Savings />,
      color: '#4caf50',
      change: '+4.8%',
      isPositive: true,
    },
    {
      title: 'Avg Interest Rate',
      value: `${stats.avgInterestRate.toFixed(2)}%`,
      icon: <Percent />,
      color: '#2196f3',
      change: '+0.2%',
      isPositive: true,
    },
    {
      title: 'Avg Monthly Growth',
      value: `${stats.avgGrowth.toFixed(2)}%`,
      icon: <ShowChart />,
      color: '#ff9800',
      change: '+0.5%',
      isPositive: true,
    },
    {
      title: 'Highest Deposit',
      value: `$${(stats.highestDeposit / 1000).toFixed(0)}K`,
      subtitle: stats.highestDepositType,
      icon: <AccountBalance />,
      color: '#9c27b0',
      change: '+8.2%',
      isPositive: true,
    },
  ];

  if (loading) {
    return (
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>
            <CircularProgress />
            <Typography variant="body1" sx={{ ml: 2 }}>
              Loading deposit analysis...
            </Typography>
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        {/* Header with title and controls */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h6" gutterBottom>
              Deposit Analysis
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Analysis of deposit accounts by type and performance
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Chart Type</InputLabel>
              <Select
                value={chartType}
                label="Chart Type"
                onChange={handleChartTypeChange}
              >
                <MenuItem value="bar">Bar Chart</MenuItem>
                <MenuItem value="pie">Pie Chart</MenuItem>
                <MenuItem value="line">Line Chart</MenuItem>
              </Select>
            </FormControl>
            
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Filter By</InputLabel>
              <Select
                value={timeRange}
                label="Filter By"
                onChange={handleTimeRangeChange}
              >
                <MenuItem value="all">All Accounts</MenuItem>
                <MenuItem value="recent">Recent (4)</MenuItem>
                <MenuItem value="high">Highest Balance</MenuItem>
                <MenuItem value="low">Lowest Balance</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>

        {error && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            {error}
            <Typography variant="body2" sx={{ mt: 0.5 }}>
              Using sample data for demonstration. Connect to backend API for real data.
            </Typography>
          </Alert>
        )}

        {/* Stats Cards */}
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {statCards.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Box sx={{ 
                backgroundColor: '#f5f5f5', 
                p: 2, 
                borderRadius: 2,
                height: '100%'
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Box sx={{ 
                    backgroundColor: `${stat.color}20`, 
                    borderRadius: '50%', 
                    p: 1, 
                    mr: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {React.cloneElement(stat.icon, { sx: { color: stat.color, fontSize: 20 } })}
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {stat.title}
                  </Typography>
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                  {stat.value}
                </Typography>
                {stat.subtitle && (
                  <Typography variant="caption" color="text.secondary">
                    {stat.subtitle}
                  </Typography>
                )}
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                  {stat.isPositive ? (
                    <TrendingUp sx={{ color: '#4caf50', fontSize: 16, mr: 0.5 }} />
                  ) : (
                    <TrendingDown sx={{ color: '#f44336', fontSize: 16, mr: 0.5 }} />
                  )}
                  <Typography variant="caption" sx={{ 
                    color: stat.isPositive ? '#4caf50' : '#f44336',
                    fontWeight: 'bold'
                  }}>
                    {stat.change}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                    from last month
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Main Chart */}
        <Box sx={{ height: 400 }}>
          {chartType === 'pie' ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ name, percent }) => `${name}: ${((percent || 0) * 100).toFixed(1)}%`}
                  outerRadius={150}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value, name, props) => {
                    if (name === 'value') return [`$${Number(value).toLocaleString()}`, 'Balance'];
                    return [value, name];
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : chartType === 'line' ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip 
                  formatter={(value, name) => {
                    if (name === 'Balance') return [`$${Number(value).toFixed(0)}K`, name];
                    return [value, name];
                  }}
                />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="Balance"
                  stroke="#8884d8"
                  strokeWidth={3}
                  activeDot={{ r: 8 }}
                  name="Balance (K$)"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="Interest Rate"
                  stroke="#82ca9d"
                  strokeWidth={2}
                  name="Interest Rate (%)"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="Monthly Growth"
                  stroke="#ffc658"
                  strokeWidth={2}
                  name="Monthly Growth (%)"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" label={{ value: 'Balance (K$)', angle: -90, position: 'insideLeft' }} />
                <YAxis yAxisId="right" orientation="right" label={{ value: 'Rate (%) ×10', angle: 90, position: 'insideRight' }} />
                <Tooltip 
                  formatter={(value, name) => {
                    if (name === 'Balance') return [`$${Number(value).toFixed(0)}K`, 'Balance'];
                    if (name === 'Interest Rate' || name === 'Monthly Growth') return [`${(Number(value) / 10).toFixed(1)}%`, name];
                    return [value, name];
                  }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="Balance" fill="#8884d8" name="Balance (K$)" />
                <Bar yAxisId="right" dataKey="Interest Rate" fill="#82ca9d" name="Interest Rate (%)" />
                <Bar yAxisId="right" dataKey="Monthly Growth" fill="#ffc658" name="Monthly Growth (%)" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Box>

        {/* Data Summary */}
        <Box sx={{ mt: 3, p: 2, backgroundColor: '#f9f9f9', borderRadius: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            Deposit Summary ({filteredData.length} accounts)
          </Typography>
          <Grid container spacing={1}>
            <Grid item xs={6} md={3}>
              <Typography variant="caption" color="text.secondary">
                Total Value:
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                ${filteredData.reduce((sum, d) => sum + d.balance, 0).toLocaleString()}
              </Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography variant="caption" color="text.secondary">
                Avg Balance:
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                ${(filteredData.reduce((sum, d) => sum + d.balance, 0) / filteredData.length || 0).toLocaleString(undefined, {
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                })}
              </Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography variant="caption" color="text.secondary">
                Highest Interest:
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                {Math.max(...filteredData.map(d => d.interestRate)).toFixed(2)}%
              </Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography variant="caption" color="text.secondary">
                Fastest Growing:
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                {Math.max(...filteredData.map(d => d.monthlyGrowth)).toFixed(2)}%
              </Typography>
            </Grid>
          </Grid>
        </Box>

        {/* Legend */}
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 2 }}>
          {filteredData.slice(0, 6).map((deposit, index) => (
            <Box key={index} sx={{ display: 'flex', alignItems: 'center' }}>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  backgroundColor: COLORS[index % COLORS.length],
                  borderRadius: '50%',
                  mr: 1,
                }}
              />
              <Typography variant="caption">
                {deposit.accountType}: ${deposit.balance.toLocaleString()}
              </Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default DepositAnalysisChart;