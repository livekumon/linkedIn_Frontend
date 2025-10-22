import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Grid,
  CircularProgress,
  Alert,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { CheckCircle } from '@mui/icons-material';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import MainLayout from '../components/Layout/MainLayout';
import { planAPI } from '../services/planService';
import { paymentAPI } from '../services/paymentService';

const Subscriptions = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [plans, setPlans] = useState([]);
  const [userPlanInfo, setUserPlanInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  useEffect(() => {
    fetchPlansAndUserInfo();
  }, []);

  const fetchPlansAndUserInfo = async () => {
    try {
      setLoading(true);
      const [plansResponse, userInfoResponse] = await Promise.all([
        planAPI.getAllPlans(),
        planAPI.getUserPlanInfo()
      ]);
      
      const fetchedPlans = plansResponse.data.data.plans;
      setPlans(fetchedPlans);
      setUserPlanInfo(userInfoResponse.data.data);
      setError('');
    } catch (err) {
      console.error('Failed to fetch plans:', err);
      // Fallback to default plans if API fails - don't show error
      setPlans(getDefaultPlans());
      setUserPlanInfo({ aiCreditsRemaining: 15, aiCreditsTotal: 15, currentPlan: null });
    } finally {
      setLoading(false);
    }
  };

  const getDefaultPlans = () => [
    {
      _id: 'free',
      name: 'Free',
      displayName: 'Free',
      price: 0,
      aiArticleCredits: 15,
      tag: null,
      isHighlighted: false,
      features: [
        { name: 'Up to 15 AI-generated articles' },
        { name: 'Basic LinkedIn integration' },
        { name: 'Standard templates' },
        { name: 'Multiple tone options' },
        { name: 'Manual publishing' },
      ],
      metadata: {
        buttonText: 'Current Plan',
        buttonVariant: 'outlined'
      }
    },
    {
      _id: 'starter',
      name: 'Starter',
      displayName: 'Starter',
      price: 5,
      aiArticleCredits: 30,
      tag: 'Best Value',
      isHighlighted: true,
      features: [
        { name: 'Up to 30 AI-generated articles' },
        { name: 'All Free features' },
        { name: 'Priority LinkedIn integration' },
        { name: 'Advanced templates' },
        { name: 'Source citation support' },
        { name: 'Content scheduling' },
      ],
      metadata: {
        buttonText: 'Get Started',
        buttonVariant: 'contained'
      }
    },
    {
      _id: 'pro',
      name: 'Pro',
      displayName: 'Pro',
      price: 10,
      aiArticleCredits: 100,
      tag: null,
      isHighlighted: false,
      features: [
        { name: 'Up to 100 AI-generated articles' },
        { name: 'All Starter features' },
        { name: 'Premium templates' },
        { name: 'Advanced analytics' },
        { name: 'Multiple LinkedIn accounts' },
        { name: 'Bulk content generation' },
        { name: 'Priority support' },
      ],
      metadata: {
        buttonText: 'Get Started',
        buttonVariant: 'contained'
      }
    },
    {
      _id: 'enterprise',
      name: 'Enterprise',
      displayName: 'Enterprise',
      price: null,
      aiArticleCredits: -1,
      isUnlimited: true,
      tag: null,
      isHighlighted: false,
      features: [
        { name: 'Unlimited AI-generated articles' },
        { name: 'All Pro features' },
        { name: 'Dedicated account manager' },
        { name: 'Custom integrations' },
        { name: 'API access' },
        { name: 'Team collaboration' },
        { name: 'White-label options' },
        { name: '24/7 Premium support' },
      ],
      metadata: {
        buttonText: 'Contact Us',
        buttonVariant: 'outlined'
      }
    },
  ];

  const handleSelectPlan = (plan) => {
    if (plan.name === 'Enterprise' || !plan.price || plan.price === 0) {
      // Redirect to contact page or show contact modal for enterprise/free plans
      window.location.href = 'mailto:support@linkedinai.com?subject=Enterprise Plan Inquiry';
    } else {
      // Open PayPal payment dialog
      setSelectedPlan(plan);
      setPaymentDialogOpen(true);
      setPaymentError('');
    }
  };

  const handleClosePaymentDialog = () => {
    setPaymentDialogOpen(false);
    setSelectedPlan(null);
    setPaymentError('');
  };

  const handlePaymentSuccess = async () => {
    setPaymentSuccess(true);
    setPaymentDialogOpen(false);
    
    // Refresh user plan info
    try {
      const userInfoResponse = await planAPI.getUserPlanInfo();
      setUserPlanInfo(userInfoResponse.data.data);
    } catch (err) {
      console.error('Error refreshing user info:', err);
    }

    // Show success message
    setTimeout(() => {
      setPaymentSuccess(false);
    }, 5000);
  };

  const paypalOptions = {
    'client-id': process.env.REACT_APP_PAYPAL_CLIENT_ID || '',
    currency: 'USD',
    intent: 'capture'
  };

  return (
    <PayPalScriptProvider options={paypalOptions}>
      <MainLayout>
        <Container maxWidth="lg">
          <Box sx={{ py: 4 }}>
          {/* User Plan Info */}
          {userPlanInfo && (
            <Paper sx={{ p: 3, mb: 4, bgcolor: 'primary.lighter', border: '1px solid', borderColor: 'primary.light' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Current Plan
                  </Typography>
                  <Typography variant="h6" fontWeight={600}>
                    {userPlanInfo.currentPlan?.displayName || 'Free'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    AI Credits Remaining
                  </Typography>
                  <Typography variant="h6" fontWeight={600} color="primary.main">
                    {userPlanInfo.aiCreditsRemaining} / {userPlanInfo.aiCreditsTotal}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          )}

          {/* Error Message */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          {paymentSuccess && (
            <Alert severity="success" sx={{ mb: 3 }} onClose={() => setPaymentSuccess(false)}>
              Payment successful! Your AI credits have been added to your account.
            </Alert>
          )}

          {/* Loading State */}
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
              <CircularProgress />
            </Box>
          ) : (
            <>
              {/* Header */}
              <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 2,
                background: 'linear-gradient(135deg, #0077B5 0%, #00A3E0 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Simple, One-Time Pricing
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
              Pay once, get AI-generated articles. No subscriptions, no recurring fees.
            </Typography>
          </Box>

              {/* Pricing Cards */}
              <Grid container spacing={3} sx={{ mb: 4 }}>
                {plans.map((plan) => (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={plan._id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    border: plan.highlighted ? 2 : 1,
                    borderColor: plan.highlighted ? 'primary.main' : 'divider',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 6,
                    },
                  }}
                  >
                    {/* Tag */}
                    {plan.tag && plan.tag !== '' && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: -12,
                        left: '50%',
                        transform: 'translateX(-50%)',
                      }}
                    >
                      <Chip
                        label={plan.tag}
                        color="warning"
                        size="small"
                        sx={{
                          fontWeight: 600,
                          fontSize: '0.75rem',
                        }}
                      />
                    </Box>
                  )}

                  <CardContent
                    sx={{
                      flexGrow: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      p: 3,
                    }}
                  >
                    {/* Plan Name */}
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        mb: 1,
                        textAlign: 'center',
                        color: 'text.primary',
                      }}
                    >
                      {plan.displayName || plan.name}
                    </Typography>

                    {/* Price */}
                    <Box sx={{ textAlign: 'center', mb: 3 }}>
                      <Typography
                        variant="h3"
                        sx={{
                          fontWeight: 700,
                          color: 'primary.main',
                        }}
                      >
                        {plan.name === 'Enterprise' || plan.price === 0 || plan.price === null || plan.price === undefined 
                          ? 'Contact Us' 
                          : `$${plan.price}`}
                      </Typography>
                      {plan.price > 0 && (
                        <Typography
                          variant="body2"
                          color="text.secondary"
                        >
                          One-time payment
                        </Typography>
                      )}
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    {/* Key Stats */}
                    <Box sx={{ mb: 2, textAlign: 'center' }}>
                      <Chip
                        label={plan.isUnlimited ? 'Unlimited' : `${plan.aiArticleCredits} Articles`}
                        color="primary"
                        sx={{
                          fontWeight: 700,
                          fontSize: '0.875rem',
                          py: 2,
                          px: 1,
                        }}
                      />
                      <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                        AI-Generated Articles
                      </Typography>
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    {/* Features */}
                    <List dense sx={{ flexGrow: 1, mb: 2 }}>
                      {(Array.isArray(plan.features) ? plan.features : []).map((feature, index) => (
                        <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                          <ListItemIcon sx={{ minWidth: 32 }}>
                            <CheckCircle
                              sx={{
                                fontSize: 18,
                                color: 'success.main',
                              }}
                            />
                          </ListItemIcon>
                          <ListItemText
                            primary={typeof feature === 'string' ? feature : feature.name}
                            primaryTypographyProps={{
                              variant: 'body2',
                              color: 'text.secondary',
                            }}
                          />
                        </ListItem>
                      ))}
                    </List>

                    {/* Button */}
                    <Button
                      variant={plan.metadata?.buttonVariant || 'contained'}
                      color="primary"
                      fullWidth
                      size="large"
                      onClick={() => handleSelectPlan(plan)}
                      disabled={plan.price === 0 || plan.disabled}
                      sx={{
                        mt: 'auto',
                        py: 1.5,
                        fontWeight: 600,
                      }}
                    >
                      {plan.metadata?.buttonText || 'Get Started'}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
                ))}
              </Grid>

              {/* Additional Info */}
          <Box
            sx={{
              mt: 6,
              p: 3,
              bgcolor: 'background.paper',
              borderRadius: 2,
              border: 1,
              borderColor: 'divider',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Frequently Asked Questions
            </Typography>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  How does the pricing work?
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Pay once and get a specific number of AI-generated articles. No subscriptions or recurring charges.
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  What happens when I run out of articles?
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Simply purchase another plan to get more AI-generated articles. Your previous articles remain accessible.
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  Can I publish more than the AI limit?
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Yes! You can manually create and publish unlimited posts. The limit is only for AI-generated content.
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  What's included in Enterprise?
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Enterprise plans are customized to your needs. Contact us to discuss unlimited articles, team features, and more.
                </Typography>
              </Grid>
              </Grid>
            </Box>
          </>
          )}
        </Box>

        {/* PayPal Payment Dialog */}
        <Dialog 
          open={paymentDialogOpen} 
          onClose={handleClosePaymentDialog}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            Complete Payment
          </DialogTitle>
          <DialogContent>
            {selectedPlan && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" gutterBottom>
                  {selectedPlan.displayName}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {selectedPlan.description}
                </Typography>
                <Box sx={{ my: 2, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
                  <Typography variant="h4" color="primary" gutterBottom>
                    ${selectedPlan.price}
                  </Typography>
                  <Typography variant="body2">
                    {selectedPlan.aiArticleCredits} AI Article Credits
                  </Typography>
                </Box>
              </Box>
            )}

            {paymentError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {paymentError}
              </Alert>
            )}

            {selectedPlan && (
              <PayPalButtons
                style={{ layout: 'vertical' }}
                createOrder={async () => {
                  try {
                    const response = await paymentAPI.createOrder(selectedPlan._id);
                    return response.data.data.orderId;
                  } catch (err) {
                    console.error('Create order error:', err);
                    setPaymentError(err.response?.data?.message || 'Failed to create order');
                    throw err;
                  }
                }}
                onApprove={async (data) => {
                  try {
                    await paymentAPI.captureOrder(data.orderID);
                    handlePaymentSuccess();
                  } catch (err) {
                    console.error('Capture order error:', err);
                    setPaymentError(err.response?.data?.message || 'Failed to complete payment');
                  }
                }}
                onError={(err) => {
                  console.error('PayPal error:', err);
                  setPaymentError('Payment failed. Please try again.');
                }}
                onCancel={() => {
                  setPaymentError('Payment cancelled.');
                }}
              />
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClosePaymentDialog}>Cancel</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </MainLayout>
    </PayPalScriptProvider>
  );
};

export default Subscriptions;

