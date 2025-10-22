import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Tabs,
  Tab,
  Paper,
  Chip,
  CircularProgress,
  Alert,
  Grid,
  Divider,
  Stack,
  Avatar,
  Badge,
  Tooltip,
  IconButton,
  alpha,
} from '@mui/material';
import {
  TrendingUp,
  Article,
  LightbulbOutlined,
  TrendingDown,
  AddCircleOutline,
  RemoveCircleOutline,
  AutoAwesome,
  Timeline as TimelineIcon,
  CalendarToday,
  Info,
} from '@mui/icons-material';
import MainLayout from '../components/Layout/MainLayout';
import { creditAPI } from '../services/creditService';

const CreditHistory = () => {
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [byIdea, setByIdea] = useState({ ideas: [], summary: {} });
  const [byArticle, setByArticle] = useState({ articles: [], summary: {} });

  useEffect(() => {
    fetchCreditHistory();
  }, []);

  const fetchCreditHistory = async () => {
    try {
      setLoading(true);
      const [ideaRes, articleRes] = await Promise.all([
        creditAPI.getCreditUsageByIdea(),
        creditAPI.getCreditUsageByArticle()
      ]);

      setByIdea(ideaRes.data.data);
      setByArticle(articleRes.data.data);
      setError('');
    } catch (err) {
      console.error('Failed to fetch credit history:', err);
      setError('Failed to load credit history');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const getTransactionTypeColor = (type) => {
    return type === 'add' ? 'success' : type === 'deduct' ? 'error' : 'default';
  };

  if (loading) {
    return (
      <MainLayout>
        <Container maxWidth="xl" sx={{ py: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
            <CircularProgress />
          </Box>
        </Container>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
            <Avatar
              sx={{
                bgcolor: 'primary.main',
                width: 56,
                height: 56,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              }}
            >
              <TimelineIcon sx={{ fontSize: 32 }} />
            </Avatar>
            <Box>
              <Typography variant="h4" fontWeight={700}>
                Credit Usage History
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Track your AI credit consumption and generation patterns
              </Typography>
            </Box>
          </Box>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        {/* Summary Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card 
              sx={{ 
                borderRadius: 3,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '150px',
                  height: '150px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  transform: 'translate(50%, -50%)',
                }
              }}
            >
              <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 600 }}>
                    Total Credits Used
                  </Typography>
                  <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 40, height: 40 }}>
                    <TrendingDown />
                  </Avatar>
                </Box>
                <Typography variant="h3" fontWeight={700} sx={{ mb: 0.5 }}>
                  {byIdea.summary?.totalCreditsUsed || 0}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Across {byIdea.summary?.totalIdeas || 0} ideas
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card 
              sx={{ 
                borderRadius: 3,
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                color: 'white',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '150px',
                  height: '150px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  transform: 'translate(50%, -50%)',
                }
              }}
            >
              <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 600 }}>
                    Articles Generated
                  </Typography>
                  <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 40, height: 40 }}>
                    <Article />
                  </Avatar>
                </Box>
                <Typography variant="h3" fontWeight={700} sx={{ mb: 0.5 }}>
                  {byArticle.summary?.totalArticlesGenerated || 0}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  {byArticle.summary?.averageCreditsPerArticle || 0} avg credits/article
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card 
              sx={{ 
                borderRadius: 3,
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                color: 'white',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '150px',
                  height: '150px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  transform: 'translate(50%, -50%)',
                }
              }}
            >
              <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 600 }}>
                    Ideas with AI
                  </Typography>
                  <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 40, height: 40 }}>
                    <AutoAwesome />
                  </Avatar>
                </Box>
                <Typography variant="h3" fontWeight={700} sx={{ mb: 0.5 }}>
                  {byIdea.summary?.ideasWithAI || 0}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  {byIdea.summary?.averageCreditsPerIdea || 0} avg credits/idea
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ borderRadius: 3, overflow: 'hidden', boxShadow: 3 }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            sx={{ 
              borderBottom: 1, 
              borderColor: 'divider',
              px: 2,
              '& .MuiTab-root': {
                fontWeight: 600,
                fontSize: '0.95rem',
              }
            }}
          >
            <Tab label="By Idea" />
            <Tab label="By Article" />
            <Tab label="All Transactions" />
          </Tabs>

          {/* By Idea Tab */}
          {tabValue === 0 && (
            <Box sx={{ p: 3 }}>
              {byIdea.ideas?.length > 0 ? (
                <Stack spacing={3}>
                  {byIdea.ideas.map((idea) => (
                    <Card 
                      key={idea._id} 
                      sx={{ 
                        borderRadius: 2,
                        border: '1px solid',
                        borderColor: 'divider',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          boxShadow: 4,
                          borderColor: 'primary.main',
                        }
                      }}
                    >
                      <CardContent>
                        {/* Idea Header */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                          <Box sx={{ flex: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                              <LightbulbOutlined sx={{ color: 'warning.main', fontSize: 20 }} />
                              <Typography variant="h6" fontWeight={600}>
                                {idea.title}
                              </Typography>
                            </Box>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                              {idea.content}
                            </Typography>
                          </Box>
                        </Box>

                        {/* Stats */}
                        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                          <Chip 
                            label={idea.status} 
                            size="small" 
                            color="primary"
                            variant="outlined"
                          />
                          <Chip 
                            icon={<TrendingDown />}
                            label={`${idea.creditsUsed} credits used`}
                            size="small"
                            sx={{
                              bgcolor: alpha('#f5576c', 0.1),
                              color: '#f5576c',
                              fontWeight: 600,
                            }}
                          />
                          <Chip 
                            icon={<Article />}
                            label={`${idea.aiGenerationCount} generations`}
                            size="small"
                            sx={{
                              bgcolor: alpha('#667eea', 0.1),
                              color: '#667eea',
                              fontWeight: 600,
                            }}
                          />
                        </Stack>

                        {/* Transactions Timeline */}
                        {idea.transactions?.length > 0 && (
                          <>
                            <Divider sx={{ my: 2 }} />
                            <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                              <TimelineIcon fontSize="small" />
                              Transaction History
                            </Typography>
                            <Stack spacing={1.5}>
                              {idea.transactions.map((tx, idx) => (
                                <Box 
                                  key={tx._id}
                                  sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 2,
                                    p: 1.5,
                                    bgcolor: alpha(tx.transactionType === 'add' ? '#00f2fe' : '#f5576c', 0.05),
                                    borderRadius: 2,
                                    borderLeft: 4,
                                    borderColor: tx.transactionType === 'add' ? '#00f2fe' : '#f5576c',
                                  }}
                                >
                                  <Avatar sx={{ 
                                    width: 36, 
                                    height: 36,
                                    bgcolor: tx.transactionType === 'add' ? alpha('#00f2fe', 0.2) : alpha('#f5576c', 0.2),
                                    color: tx.transactionType === 'add' ? '#00f2fe' : '#f5576c'
                                  }}>
                                    {tx.transactionType === 'add' ? <AddCircleOutline fontSize="small" /> : <RemoveCircleOutline fontSize="small" />}
                                  </Avatar>
                                  <Box sx={{ flex: 1 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                      <Typography variant="body2" fontWeight={600}>
                                        {tx.transactionType === 'add' ? '+' : '-'}{tx.creditsChanged} credits
                                      </Typography>
                                      <Chip label={tx.reason} size="small" variant="outlined" sx={{ height: 20, fontSize: '0.7rem' }} />
                                    </Box>
                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                      <CalendarToday sx={{ fontSize: 12 }} />
                                      {new Date(tx.createdAt).toLocaleString()}
                                    </Typography>
                                  </Box>
                                  <Box sx={{ textAlign: 'right' }}>
                                    <Typography variant="caption" color="text.secondary">
                                      Balance
                                    </Typography>
                                    <Typography variant="body2" fontWeight={600}>
                                      {tx.creditsAfterTransaction}
                                    </Typography>
                                  </Box>
                                </Box>
                              ))}
                            </Stack>
                          </>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
              ) : (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <LightbulbOutlined sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" fontWeight={600}>
                    No ideas with AI credit usage yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Start generating AI articles to see your credit history
                  </Typography>
                </Box>
              )}
            </Box>
          )}

          {/* By Article Tab */}
          {tabValue === 1 && (
            <Box sx={{ p: 3 }}>
              {byArticle.articles?.length > 0 ? (
                <Grid container spacing={2}>
                  {byArticle.articles.map((article, idx) => (
                    <Grid size={{ xs: 12, md: 6 }} key={article._id}>
                      <Card 
                        sx={{ 
                          borderRadius: 2,
                          border: '1px solid',
                          borderColor: 'divider',
                          height: '100%',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            boxShadow: 4,
                            borderColor: 'secondary.main',
                          }
                        }}
                      >
                        <CardContent>
                          {/* Header */}
                          <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                            <Box sx={{ flex: 1 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                <Article sx={{ color: 'secondary.main', fontSize: 20 }} />
                                <Typography variant="subtitle1" fontWeight={600}>
                                  {article.ideaTitle}
                                </Typography>
                              </Box>
                              {article.ideaStatus && (
                                <Chip 
                                  label={article.ideaStatus} 
                                  size="small" 
                                  variant="outlined"
                                  sx={{ mb: 1 }}
                                />
                              )}
                            </Box>
                            <Chip 
                              icon={<TrendingDown />}
                              label={`${article.creditsUsed}`}
                              size="small"
                              sx={{
                                bgcolor: alpha('#f5576c', 0.1),
                                color: '#f5576c',
                                fontWeight: 700,
                              }}
                            />
                          </Box>

                          {/* Article Preview */}
                          <Box 
                            sx={{ 
                              p: 2, 
                              bgcolor: 'action.hover', 
                              borderRadius: 1.5,
                              mb: 2,
                              maxHeight: 150,
                              overflow: 'hidden',
                              position: 'relative',
                              '&::after': {
                                content: '""',
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                height: '40px',
                                background: 'linear-gradient(transparent, rgba(245, 245, 245, 1))',
                              }
                            }}
                          >
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem', lineHeight: 1.6 }}>
                              {article.article?.content?.substring(0, 200) || article.notes || 'No preview available'}...
                            </Typography>
                          </Box>

                          {/* Footer */}
                          <Divider sx={{ my: 1.5 }} />
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <CalendarToday sx={{ fontSize: 14, color: 'text.secondary' }} />
                              <Typography variant="caption" color="text.secondary">
                                {new Date(article.generatedAt).toLocaleDateString()}
                              </Typography>
                            </Box>
                            {article.article?.tone && (
                              <Chip 
                                label={article.article.tone} 
                                size="small" 
                                variant="outlined"
                                sx={{ textTransform: 'capitalize' }}
                              />
                            )}
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Article sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" fontWeight={600}>
                    No articles generated yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Generate your first AI article to see it here
                  </Typography>
                </Box>
              )}
            </Box>
          )}

          {/* All Transactions Tab */}
          {tabValue === 2 && (
            <Box sx={{ p: 3 }}>
              <AllTransactionsView />
            </Box>
          )}
        </Paper>
      </Container>
    </MainLayout>
  );
};

// Sub-component for all transactions view
const AllTransactionsView = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllTransactions();
  }, []);

  const fetchAllTransactions = async () => {
    try {
      const res = await creditAPI.getCreditTransactions();
      setTransactions(res.data.data.transactions || []);
    } catch (err) {
      console.error('Failed to fetch transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (transactions.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <TimelineIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h6" color="text.secondary" fontWeight={600}>
          No transactions yet
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Your credit transaction history will appear here
        </Typography>
      </Box>
    );
  }

  return (
    <Stack spacing={2}>
      {transactions.map((tx, idx) => (
        <Card 
          key={tx._id}
          sx={{ 
            borderRadius: 2,
            border: '1px solid',
            borderColor: 'divider',
            transition: 'all 0.3s ease',
            '&:hover': {
              boxShadow: 3,
              borderColor: tx.transactionType === 'add' ? 'success.main' : 'error.main',
            }
          }}
        >
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {/* Icon */}
              <Avatar sx={{ 
                width: 48, 
                height: 48,
                bgcolor: tx.transactionType === 'add' ? alpha('#00f2fe', 0.15) : alpha('#f5576c', 0.15),
                color: tx.transactionType === 'add' ? '#00f2fe' : '#f5576c'
              }}>
                {tx.transactionType === 'add' ? <AddCircleOutline /> : <RemoveCircleOutline />}
              </Avatar>

              {/* Content */}
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                  <Typography variant="h6" fontWeight={700} color={tx.transactionType === 'add' ? 'success.main' : 'error.main'}>
                    {tx.transactionType === 'add' ? '+' : '-'}{tx.creditsChanged}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    credits
                  </Typography>
                  <Chip 
                    label={tx.reason} 
                    size="small" 
                    variant="outlined"
                    sx={{ ml: 1 }}
                  />
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <CalendarToday sx={{ fontSize: 12 }} />
                  {new Date(tx.createdAt).toLocaleString()}
                </Typography>
                {tx.notes && (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1, fontStyle: 'italic' }}>
                    {tx.notes}
                  </Typography>
                )}
              </Box>

              {/* Balance Info */}
              <Box sx={{ textAlign: 'right' }}>
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: 0.5,
                  p: 1.5,
                  bgcolor: 'action.hover',
                  borderRadius: 1.5,
                  minWidth: 120
                }}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Before
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {tx.creditsBeforeTransaction}
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      After
                    </Typography>
                    <Typography variant="body1" fontWeight={700} color="primary">
                      {tx.creditsAfterTransaction}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
};

export default CreditHistory;

