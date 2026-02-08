import React from 'react';
import { 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Box,
  Tooltip,
  IconButton 
} from '@mui/material';
import {
  AccountBalance as AccountBalanceIcon,
  TrendingUp as TrendingUpIcon,
  Savings as SavingsIcon,
  CreditCard as CreditCardIcon,
  MonetizationOn as MonetizationOnIcon,
  ShowChart as ShowChartIcon,
  InfoOutlined as InfoIcon,
} from '@mui/icons-material';
import { FinancialSummary } from '../services/api';

interface FinancialMetricsProps {
  summary: FinancialSummary;
}

const FinancialMetrics: React.FC<FinancialMetricsProps> = ({ summary }) => {
  const metrics = [
    {
      title: 'Total Assets',
      value: summary.totalAssets,
      formattedValue: `$${(summary.totalAssets / 1000000).toFixed(2)}M`,
      icon: <AccountBalanceIcon />,
      color: '#4caf50',
      tooltip: 'Total value of all assets including cash, investments, and property',
      trend: '+3.2%',
      isPositive: true,
    },
    {
      title: 'Net Worth',
      value: summary.netWorth,
      formattedValue: `$${(summary.netWorth / 1000000).toFixed(2)}M`,
      icon: <TrendingUpIcon />,
      color: '#2196f3',
      tooltip: 'Assets minus Liabilities (Total Equity)',
      trend: '+5.2%',
      isPositive: true,
    },
    {
      title: 'Total Deposits',
      value: summary.totalDeposits,
      formattedValue: `$${(summary.totalDeposits / 1000000).toFixed(2)}M`,
      icon: <SavingsIcon />,
      color: '#ff9800',
      tooltip: 'Total customer deposits across all account types',
      trend: '+4.8%',
      isPositive: true,
    },
    {
      title: 'Total Loans',
      value: summary.totalLoans,
      formattedValue: `$${(summary.totalLoans / 1000000).toFixed(2)}M`,
      icon: <CreditCardIcon />,
      color: '#f44336',
      tooltip: 'Total outstanding loans to customers',
      trend: '+2.1%',
      isPositive: true,
    },
    {
      title: 'Monthly Revenue',
      value: summary.monthlyRevenue,
      formattedValue: `$${(summary.monthlyRevenue / 1000).toFixed(0)}K`,
      icon: <MonetizationOnIcon />,
      color: '#9c27b0',
      tooltip: 'Revenue generated in the current month',
      trend: '+8.5%',
      isPositive: true,
    },
    {
      title: 'Profit Margin',
      value: summary.profitMargin,
      formattedValue: `${summary.profitMargin.toFixed(1)}%`,
      icon: <ShowChartIcon />,
      color: '#009688',
      tooltip: 'Net profit as a percentage of total revenue',
      trend: '+1.5%',
      isPositive: summary.profitMargin > 20,
    },
  ];

  // Calculate derived metrics
  const debtToAssetRatio = (summary.totalLiabilities / summary.totalAssets) * 100;
  const loanToDepositRatio = (summary.totalLoans / summary.totalDeposits) * 100;
  const liquidityRatio = ((summary.totalDeposits - summary.totalLoans) / summary.totalDeposits) * 100;

  const derivedMetrics = [
    {
      title: 'Debt-to-Asset Ratio',
      value: debtToAssetRatio.toFixed(1) + '%',
      description: debtToAssetRatio < 40 ? 'Healthy' : 'High',
      status: debtToAssetRatio < 40 ? 'success' : 'warning',
    },
    {
      title: 'Loan-to-Deposit Ratio',
      value: loanToDepositRatio.toFixed(1) + '%',
      description: loanToDepositRatio < 80 ? 'Sustainable' : 'High',
      status: loanToDepositRatio < 80 ? 'success' : 'warning',
    },
    {
      title: 'Liquidity Ratio',
      value: liquidityRatio.toFixed(1) + '%',
      description: liquidityRatio > 20 ? 'Good' : 'Low',
      status: liquidityRatio > 20 ? 'success' : 'warning',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return '#4caf50';
      case 'warning': return '#ff9800';
      case 'danger': return '#f44336';
      default: return '#757575';
    }
  };

  return (
    <>
      {/* Main Financial Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {metrics.map((metric, index) => (
          <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
            <Card 
              sx={{ 
                height: '100%',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: 4,
                }
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box
                    sx={{
                      backgroundColor: `${metric.color}20`,
                      borderRadius: '50%',
                      p: 1,
                      mr: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {React.cloneElement(metric.icon, { 
                      sx: { 
                        color: metric.color,
                        fontSize: 20 
                      } 
                    })}
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body1" component="div" sx={{ fontWeight: 'medium' }}>
                      {metric.title}
                    </Typography>
                  </Box>
                  <Tooltip title={metric.tooltip} arrow>
                    <IconButton size="small">
                      <InfoIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                    </IconButton>
                  </Tooltip>
                </Box>
                
                <Typography variant="h4" component="div" sx={{ 
                  fontWeight: 'bold',
                  mb: 1 
                }}>
                  {metric.formattedValue}
                </Typography>
                
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <Typography variant="caption" color="text.secondary">
                    {metric.trend} from last month
                  </Typography>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    backgroundColor: metric.isPositive ? '#e8f5e9' : '#ffebee',
                    px: 1,
                    py: 0.25,
                    borderRadius: 1,
                  }}>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        color: metric.isPositive ? '#4caf50' : '#f44336',
                        fontWeight: 'bold'
                      }}
                    >
                      {metric.isPositive ? '↑' : '↓'} {metric.trend}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Derived Metrics */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
          Key Financial Ratios
        </Typography>
        <Grid container spacing={2}>
          {derivedMetrics.map((metric, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card variant="outlined">
                <CardContent sx={{ py: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        {metric.title}
                      </Typography>
                      <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                        {metric.value}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        backgroundColor: `${getStatusColor(metric.status)}20`,
                        color: getStatusColor(metric.status),
                        px: 2,
                        py: 0.5,
                        borderRadius: 2,
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                      }}
                    >
                      {metric.description}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Summary Stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Box sx={{ 
            backgroundColor: '#f5f5f5', 
            p: 2, 
            borderRadius: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <Box>
              <Typography variant="body2" color="text.secondary">
                Total Liabilities
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                ${(summary.totalLiabilities / 1000000).toFixed(2)}M
              </Typography>
            </Box>
            <Typography 
              variant="caption" 
              sx={{ 
                color: debtToAssetRatio < 40 ? '#4caf50' : '#f44336',
                fontWeight: 'bold'
              }}
            >
              {debtToAssetRatio.toFixed(1)}% of assets
            </Typography>
          </Box>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Box sx={{ 
            backgroundColor: '#f5f5f5', 
            p: 2, 
            borderRadius: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <Box>
              <Typography variant="body2" color="text.secondary">
                Asset Growth Rate
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                +3.2%
              </Typography>
            </Box>
            <Typography variant="caption" color="text.secondary">
              Quarterly
            </Typography>
          </Box>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Box sx={{ 
            backgroundColor: '#f5f5f5', 
            p: 2, 
            borderRadius: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <Box>
              <Typography variant="body2" color="text.secondary">
                Customer Accounts
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                15,842
              </Typography>
            </Box>
            <Typography variant="caption" color="success.main" sx={{ fontWeight: 'bold' }}>
              +245 new
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default FinancialMetrics;