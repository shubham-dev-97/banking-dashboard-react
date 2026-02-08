import React, { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';
import {
  Container,
  Typography,
  Box,
  Paper,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Warning,
  AccountBalance,
  Savings,
  CreditCard,
  ShowChart,
  MonetizationOn,
  Assessment,
  PieChart as PieChartIcon,
} from '@mui/icons-material';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { dashboardAPI, FinancialSummary } from './services/api';

const SummaryPage: React.FC = () => {
  const [summary, setSummary] = useState<FinancialSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSummaryData();
  }, []);

  const fetchSummaryData = async () => {
    try {
      const response = await dashboardAPI.getSummary();
      setSummary(response.data as FinancialSummary);
    } catch (error) {
      console.error('Error fetching summary data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !summary) {
    return <Typography>Loading summary data...</Typography>;
  }

  // Calculate derived metrics
  const debtToAssetRatio = (summary.totalLiabilities / summary.totalAssets) * 100;
  const loanToDepositRatio = (summary.totalLoans / summary.totalDeposits) * 100;
  const monthlyProfit = summary.monthlyRevenue * (summary.profitMargin / 100);

  // Prepare data for charts
  const assetComposition = [
    { name: 'Deposits', value: summary.totalDeposits },
    { name: 'Loans', value: summary.totalLoans },
    { name: 'Other Assets', value: summary.totalAssets - summary.totalDeposits - summary.totalLoans },
  ];

  const performanceData = [
    { name: 'Assets', value: summary.totalAssets / 1000000 },
    { name: 'Liabilities', value: summary.totalLiabilities / 1000000 },
    { name: 'Net Worth', value: summary.netWorth / 1000000 },
    { name: 'Monthly Revenue', value: summary.monthlyRevenue / 1000 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

  // Determine financial health indicators
  const getFinancialHealth = () => {
    const indicators = [];
    
    if (debtToAssetRatio < 40) {
      indicators.push({ text: 'Healthy Debt-to-Asset Ratio', icon: <CheckCircle color="success" /> });
    } else {
      indicators.push({ text: 'High Debt-to-Asset Ratio', icon: <Warning color="warning" /> });
    }

    if (loanToDepositRatio < 80) {
      indicators.push({ text: 'Sustainable Loan-to-Deposit Ratio', icon: <CheckCircle color="success" /> });
    } else {
      indicators.push({ text: 'High Loan-to-Deposit Ratio', icon: <Warning color="warning" /> });
    }

    if (summary.profitMargin > 20) {
      indicators.push({ text: 'Strong Profit Margin', icon: <CheckCircle color="success" /> });
    } else {
      indicators.push({ text: 'Moderate Profit Margin', icon: <TrendingUp color="info" /> });
    }

    if (summary.netWorth > 0) {
      indicators.push({ text: 'Positive Net Worth', icon: <CheckCircle color="success" /> });
    }

    return indicators;
  };

  const healthIndicators = getFinancialHealth();

  return (
    <Container maxWidth="xl">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Financial Summary & Insights
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Comprehensive overview of financial performance and key metrics
        </Typography>
      </Box>

      {/* Key Metrics Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <AccountBalance sx={{ color: '#4caf50', mr: 2 }} />
                <Typography variant="h6">Total Assets</Typography>
              </Box>
              <Typography variant="h4">
                ${(summary.totalAssets / 1000000).toFixed(2)}M
              </Typography>
              <Typography variant="body2" color="text.secondary">
                +2.5% from last quarter
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CreditCard sx={{ color: '#f44336', mr: 2 }} />
                <Typography variant="h6">Total Liabilities</Typography>
              </Box>
              <Typography variant="h4">
                ${(summary.totalLiabilities / 1000000).toFixed(2)}M
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {debtToAssetRatio.toFixed(1)}% of assets
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <TrendingUp sx={{ color: '#2196f3', mr: 2 }} />
                <Typography variant="h6">Net Worth</Typography>
              </Box>
              <Typography variant="h4">
                ${(summary.netWorth / 1000000).toFixed(2)}M
              </Typography>
              <Typography variant="body2" color="text.secondary">
                +5.2% growth YTD
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <MonetizationOn sx={{ color: '#ff9800', mr: 2 }} />
                <Typography variant="h6">Monthly Profit</Typography>
              </Box>
              <Typography variant="h4">
                ${monthlyProfit.toLocaleString(undefined, {
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                })}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {summary.profitMargin.toFixed(1)}% margin
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts and Insights */}
      <Grid container spacing={3}>
        {/* Asset Composition Pie Chart */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Asset Composition
            </Typography>
            <Box sx={{ height: 300, mb: 2 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={assetComposition}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {assetComposition.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                </PieChart>
              </ResponsiveContainer>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-around' }}>
              {assetComposition.map((item, index) => (
                <Box key={index} sx={{ textAlign: 'center' }}>
                  <Typography variant="body2" color="text.secondary">
                    {item.name}
                  </Typography>
                  <Typography variant="h6">
                    ${(item.value / 1000000).toFixed(2)}M
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* Key Ratios and Metrics */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Key Financial Ratios
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography color="text.secondary" gutterBottom>
                      Debt-to-Asset Ratio
                    </Typography>
                    <Typography variant="h5">
                      {debtToAssetRatio.toFixed(1)}%
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                      {debtToAssetRatio < 40 ? (
                        <TrendingDown color="success" fontSize="small" />
                      ) : (
                        <Warning color="warning" fontSize="small" />
                      )}
                      <Typography variant="body2" sx={{ ml: 1 }}>
                        {debtToAssetRatio < 40 ? 'Healthy' : 'Needs Attention'}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography color="text.secondary" gutterBottom>
                      Loan-to-Deposit Ratio
                    </Typography>
                    <Typography variant="h5">
                      {loanToDepositRatio.toFixed(1)}%
                    </Typography>
                    <Box sx={{ display: '-flex', alignItems: 'center', mt: 1 }}>
                      {loanToDepositRatio < 80 ? (
                        <CheckCircle color="success" fontSize="small" />
                      ) : (
                        <Warning color="warning" fontSize="small" />
                      )}
                      <Typography variant="body2" sx={{ ml: 1 }}>
                        {loanToDepositRatio < 80 ? 'Sustainable' : 'High'}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography color="text.secondary" gutterBottom>
                      Profit Margin
                    </Typography>
                    <Typography variant="h5">
                      {summary.profitMargin.toFixed(1)}%
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                      {summary.profitMargin > 25 ? (
                        <TrendingUp color="success" fontSize="small" />
                      ) : summary.profitMargin > 15 ? (
                        <TrendingUp color="info" fontSize="small" />
                      ) : (
                        <TrendingDown color="warning" fontSize="small" />
                      )}
                      <Typography variant="body2" sx={{ ml: 1 }}>
                        {summary.profitMargin > 25 ? 'Excellent' : summary.profitMargin > 15 ? 'Good' : 'Fair'}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography color="text.secondary" gutterBottom>
                      Net Worth Growth
                    </Typography>
                    <Typography variant="h5">+5.2%</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                      <TrendingUp color="success" fontSize="small" />
                      <Typography variant="body2" sx={{ ml: 1 }}>
                        Positive Trend
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Financial Health Indicators */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Financial Health Indicators
            </Typography>
            <List>
              {healthIndicators.map((indicator, index) => (
                <React.Fragment key={index}>
                  <ListItem>
                    <ListItemIcon>{indicator.icon}</ListItemIcon>
                    <ListItemText primary={indicator.text} />
                  </ListItem>
                  {index < healthIndicators.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Performance Bar Chart */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Performance Overview (Scaled)
            </Typography>
            <Box sx={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value) => {
                    if (typeof value === 'number' && value > 1000) return [`$${value.toFixed(2)}M`, 'Value'];
                    return [`$${Number(value).toFixed(0)}K`, 'Value'];
                  }} />
                  <Legend />
                  <Bar dataKey="value" fill="#8884d8" name="Value" />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Recommendations */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Strategic Recommendations
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" gutterBottom>
                      <ShowChart sx={{ verticalAlign: 'middle', mr: 1 }} />
                      Growth Strategy
                    </Typography>
                    <Typography variant="body2">
                      Consider increasing deposit interest rates by 0.25% to attract more long-term deposits.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" gutterBottom>
                      <Assessment sx={{ verticalAlign: 'middle', mr: 1 }} />
                      Risk Management
                    </Typography>
                    <Typography variant="body2">
                      Monitor loan-to-deposit ratio closely. Consider diversifying loan portfolio to reduce risk.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" gutterBottom>
                      <PieChartIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                      Portfolio Optimization
                    </Typography>
                    <Typography variant="body2">
                      Increase allocation to higher-margin personal loans while maintaining credit quality.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default SummaryPage;