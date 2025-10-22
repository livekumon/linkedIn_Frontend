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
} from '@mui/material';
import {
  Article,
  LightbulbOutlined,
  Timeline as TimelineIcon,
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
          <Typography variant="h4" fontWeight={700} sx={{ mb: 0.5 }}>
            Credit Usage History
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Track your AI credit consumption and generation patterns
          </Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        {/* Summary Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>
                  Total Credits Used
                </Typography>
                <Typography variant="h3" fontWeight={700} sx={{ my: 1.5 }}>
                  {byIdea.summary?.totalCreditsUsed || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Across {byIdea.summary?.totalIdeas || 0} ideas
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>
                  Articles Generated
                </Typography>
                <Typography variant="h3" fontWeight={700} sx={{ my: 1.5 }}>
                  {byArticle.summary?.totalArticlesGenerated || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {byArticle.summary?.averageCreditsPerArticle || 0} avg per article
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>
                  Ideas with AI
                </Typography>
                <Typography variant="h3" fontWeight={700} sx={{ my: 1.5 }}>
                  {byIdea.summary?.ideasWithAI || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {byIdea.summary?.averageCreditsPerIdea || 0} avg per idea
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper variant="outlined" sx={{ borderRadius: 2, overflow: 'hidden' }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            sx={{ 
              borderBottom: 1, 
              borderColor: 'divider',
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
                <Stack spacing={2}>
                  {byIdea.ideas.map((idea) => (
                    <Card key={idea._id} variant="outlined" sx={{ borderRadius: 1 }}>
                      <CardContent>
                        {/* Idea Header */}
                        <Typography variant="h6" fontWeight={600} sx={{ mb: 0.5 }}>
                          {idea.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          {idea.content}
                        </Typography>

                        {/* Stats */}
                        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                          <Chip label={idea.status} size="small" variant="outlined" />
                          <Chip label={`${idea.creditsUsed} credits`} size="small" />
                          <Chip label={`${idea.aiGenerationCount} gen`} size="small" variant="outlined" />
                        </Stack>

                        {/* Transactions */}
                        {idea.transactions?.length > 0 && (
                          <>
                            <Divider sx={{ my: 2 }} />
                            <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1, mb: 1.5, display: 'block' }}>
                              Transactions
                            </Typography>
                            <Stack spacing={1}>
                              {idea.transactions.map((tx) => (
                                <Box 
                                  key={tx._id}
                                  sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    py: 1,
                                    borderBottom: '1px solid',
                                    borderColor: 'divider',
                                    '&:last-child': { borderBottom: 'none' }
                                  }}
                                >
                                  <Box sx={{ flex: 1 }}>
                                    <Typography variant="body2" fontWeight={600}>
                                      {tx.transactionType === 'add' ? '+' : '-'}{tx.creditsChanged}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      {new Date(tx.createdAt).toLocaleString()}
                                    </Typography>
                                  </Box>
                                  <Chip label={tx.reason} size="small" variant="outlined" />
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
                <Stack spacing={2}>
                  {byArticle.articles.map((article) => (
                    <Card key={article._id} variant="outlined" sx={{ borderRadius: 1 }}>
                      <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                          <Typography variant="h6" fontWeight={600}>
                            {article.ideaTitle}
                          </Typography>
                          <Chip label={`${article.creditsUsed}`} size="small" />
                        </Box>
                        
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          {article.article?.content?.substring(0, 150) || 'No preview'}...
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(article.generatedAt).toLocaleDateString()}
                          </Typography>
                          {article.article?.tone && (
                            <>
                              <Typography variant="caption" color="text.secondary">•</Typography>
                              <Typography variant="caption" color="text.secondary">
                                {article.article.tone}
                              </Typography>
                            </>
                          )}
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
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
    <Stack spacing={0}>
      {transactions.map((tx, idx) => (
        <Box 
          key={tx._id}
          sx={{ 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            py: 2,
            px: 0,
            borderBottom: '1px solid',
            borderColor: 'divider',
            '&:last-child': { borderBottom: 'none' }
          }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography variant="body1" fontWeight={600}>
              {tx.transactionType === 'add' ? '+' : '-'}{tx.creditsChanged} credits
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {new Date(tx.createdAt).toLocaleString()} • {tx.reason}
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="body2" fontWeight={600}>
              {tx.creditsAfterTransaction}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              balance
            </Typography>
          </Box>
        </Box>
      ))}
    </Stack>
  );
};

export default CreditHistory;

