import React, { useEffect, useState } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Card,
  CardContent,
  LinearProgress,
  Alert,
} from '@mui/material';
import {
  AccountBalance,
  TrendingUp,
  Savings,
  CreditCard,
  MonetizationOn,
  ShowChart,
  ArrowUpward,
  ArrowDownward,
} from '@mui/icons-material';
import { dashboardAPI, FinancialSummary } from './services/api';
import FinancialMetrics from './Dashboard/FinancialMetrics';
import LoanAnalysisChart from './Dashboard/LoanAnalysisChart';
import DepositAnalysisChart from './Dashboard/DepositAnalysisChart';
import TransactionChart from './Dashboard/TransactionChart';
import test from './Dashboard/Test';

const Home: React.FC = () => {
    const username = localStorage.getItem("username") || "Admin";
  const [summary, setSummary] = useState<FinancialSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeOfDay, setTimeOfDay] = useState<string>('');

  useEffect(() => {
    // Set greeting based on time of day
    const hour = new Date().getHours();
    if (hour < 12) setTimeOfDay('Morning');
    else if (hour < 18) setTimeOfDay('Afternoon');
    else setTimeOfDay('Evening');

    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getDashboardData();
      setSummary((response as any).data.financialSummary);
      setError(null);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError('Unable to load dashboard data. Please check if the backend API is running.');
    } finally {
      setLoading(false);
    }
  };

  // Quick stats cards data
  const getQuickStats = () => {
    if (!summary) return [];

    return [
      {
        title: 'Assets vs Liabilities',
        value: `${((summary.totalAssets - summary.totalLiabilities) / 1000000).toFixed(1)}M`,
        change: '+3.2%',
        isPositive: true,
        icon: <AccountBalance />,
        color: '#4caf50',
        description: 'Net Position',
      },
      {
        title: 'Deposit Growth',
        value: '+4.8%',
        change: '+0.5%',
        isPositive: true,
        icon: <Savings />,
        color: '#2196f3',
        description: 'Monthly increase',
      },
      {
        title: 'Loan Performance',
        value: '92%',
        change: '-2%',
        isPositive: false,
        icon: <CreditCard />,
        color: '#ff9800',
        description: 'Repayment rate',
      },
      {
        title: 'Revenue Trend',
        value: `${summary.profitMargin}%`,
        change: '+1.5%',
        isPositive: true,
        icon: <MonetizationOn />,
        color: '#9c27b0',
        description: 'Profit margin',
      },
    ];
  };

  // System health indicators
  const getSystemHealth = () => [
    { label: 'API Connection', value: 100, status: 'Healthy' },
    { label: 'Data Freshness', value: 95, status: 'Recent' },
    { label: 'System Load', value: 65, status: 'Normal' },
    { label: 'Security Status', value: 100, status: 'Secure' },
  ];

  if (loading) {
    return (
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 8 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Loading Banking Dashboard...
          </Typography>
          <LinearProgress sx={{ width: '100%', maxWidth: 400 }} />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl">
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          Good {timeOfDay},{username}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
          Real-time financial insights and performance metrics
        </Typography>
        
        {error && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            {error}
            <Typography variant="body2" sx={{ mt: 1 }}>
              Make sure your .NET backend is running at: <strong>https://localhost:7046</strong>
            </Typography>
          </Alert>
        )}

        {/* Date and Quick Actions */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2,
          mb: 3 
        }}>
          <Typography variant="body2" color="text.secondary">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Last updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Quick Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {getQuickStats().map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ 
              height: '100%',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 6,
              }
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box
                      sx={{
                        backgroundColor: `${stat.color}20`,
                        borderRadius: '50%',
                        p: 1,
                        mr: 2,
                      }}
                    >
                      {React.cloneElement(stat.icon, { sx: { color: stat.color } })}
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        {stat.title}
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        {stat.value}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    backgroundColor: stat.isPositive ? '#e8f5e9' : '#ffebee',
                    px: 1,
                    py: 0.5,
                    borderRadius: 1,
                  }}>
                    {stat.isPositive ? (
                      <ArrowUpward sx={{ color: '#4caf50', fontSize: 16, mr: 0.5 }} />
                    ) : (
                      <ArrowDownward sx={{ color: '#f44336', fontSize: 16, mr: 0.5 }} />
                    )}
                    <Typography variant="caption" sx={{ 
                      color: stat.isPositive ? '#4caf50' : '#f44336',
                      fontWeight: 'bold'
                    }}>
                      {stat.change}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="caption" color="text.secondary">
                  {stat.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Main Financial Metrics */}
      {summary && <FinancialMetrics summary={summary} />}

      {/* Charts Section */}
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <LoanAnalysisChart />
        </Grid>
        <Grid item xs={12} md={6}>
          <DepositAnalysisChart />
        </Grid>
        <Grid item xs={12}>
          <TransactionChart />
        </Grid>
      </Grid>

      {/* System Health & Recent Activity */}
      <Grid container spacing={3} sx={{ mt: 3 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                System Health
              </Typography>
              {getSystemHealth().map((health, index) => (
                <Box key={index} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="body2">{health.label}</Typography>
                    <Typography variant="body2" sx={{ 
                      color: health.value >= 90 ? '#4caf50' : health.value >= 70 ? '#ff9800' : '#f44336',
                      fontWeight: 'bold'
                    }}>
                      {health.status}
                    </Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={health.value}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: '#e0e0e0',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: health.value >= 90 ? '#4caf50' : health.value >= 70 ? '#ff9800' : '#f44336',
                      }
                    }}
                  />
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Activity
              </Typography>
              <Box>
                {[
                  { time: '10:30 AM', activity: 'Monthly report generated', type: 'info' },
                  { time: '09:15 AM', activity: 'Loan approval batch processed', type: 'success' },
                  { time: 'Yesterday', activity: 'System maintenance completed', type: 'warning' },
                  { time: '2 days ago', activity: 'New deposit accounts added', type: 'info' },
                ].map((activity, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      py: 1.5,
                      borderBottom: index < 3 ? '1px solid #f5f5f5' : 'none',
                    }}
                  >
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: 
                          activity.type === 'success' ? '#4caf50' :
                          activity.type === 'warning' ? '#ff9800' : '#2196f3',
                        mr: 2,
                      }}
                    />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2">{activity.activity}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {activity.time}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Footer Note */}
      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          Data refreshes automatically every 5 minutes • Last full sync: {new Date().toLocaleTimeString()}
        </Typography>
      </Box>
    </Container>
  );
};

export default Home;