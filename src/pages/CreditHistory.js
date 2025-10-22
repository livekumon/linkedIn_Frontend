import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  CircularProgress,
  Alert,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  LinearProgress,
} from '@mui/material';
import {
  ExpandMore,
  TrendingUp,
  Article,
  LightbulbOutlined,
  History,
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
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Credit Usage History
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Track your AI credit consumption across ideas and articles
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        {/* Summary Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <TrendingUp sx={{ color: 'primary.main' }} />
                  <Typography variant="body2" color="text.secondary">
                    Total Credits Used
                  </Typography>
                </Box>
                <Typography variant="h3" fontWeight={700} color="primary">
                  {byIdea.summary?.totalCreditsUsed || 0}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Across {byIdea.summary?.totalIdeas || 0} ideas
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Article sx={{ color: 'secondary.main' }} />
                  <Typography variant="body2" color="text.secondary">
                    Articles Generated
                  </Typography>
                </Box>
                <Typography variant="h3" fontWeight={700} color="secondary">
                  {byArticle.summary?.totalArticlesGenerated || 0}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {byArticle.summary?.averageCreditsPerArticle || 0} avg credits/article
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <LightbulbOutlined sx={{ color: 'warning.main' }} />
                  <Typography variant="body2" color="text.secondary">
                    Ideas with AI
                  </Typography>
                </Box>
                <Typography variant="h3" fontWeight={700} color="warning.main">
                  {byIdea.summary?.ideasWithAI || 0}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {byIdea.summary?.averageCreditsPerIdea || 0} avg credits/idea
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ borderRadius: 2, overflow: 'hidden' }}>
          <Tabs value={tabValue} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tab label="By Idea" />
            <Tab label="By Article" />
            <Tab label="All Transactions" />
          </Tabs>

          {/* By Idea Tab */}
          {tabValue === 0 && (
            <Box sx={{ p: 3 }}>
              {byIdea.ideas?.length > 0 ? (
                <Box>
                  {byIdea.ideas.map((idea) => (
                    <Accordion key={idea._id} sx={{ mb: 2, '&:before': { display: 'none' } }}>
                      <AccordionSummary expandIcon={<ExpandMore />}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', pr: 2 }}>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="h6" fontWeight={600}>
                              {idea.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                              {idea.content}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                            <Chip 
                              label={idea.status} 
                              size="small" 
                              color="primary"
                              variant="outlined"
                            />
                            <Chip 
                              label={`${idea.creditsUsed} credits`}
                              size="small"
                              color={idea.creditsUsed > 0 ? 'error' : 'default'}
                            />
                            <Chip 
                              label={`${idea.aiGenerationCount} generations`}
                              size="small"
                              color="secondary"
                              variant="outlined"
                            />
                          </Box>
                        </Box>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Divider sx={{ mb: 2 }} />
                        <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 2 }}>
                          Credit Transaction History
                        </Typography>
                        {idea.transactions?.length > 0 ? (
                          <TableContainer>
                            <Table size="small">
                              <TableHead>
                                <TableRow>
                                  <TableCell>Date</TableCell>
                                  <TableCell>Type</TableCell>
                                  <TableCell>Credits</TableCell>
                                  <TableCell>Reason</TableCell>
                                  <TableCell>Details</TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {idea.transactions.map((tx) => (
                                  <TableRow key={tx._id}>
                                    <TableCell>
                                      {new Date(tx.createdAt).toLocaleString()}
                                    </TableCell>
                                    <TableCell>
                                      <Chip 
                                        label={tx.transactionType}
                                        size="small"
                                        color={getTransactionTypeColor(tx.transactionType)}
                                      />
                                    </TableCell>
                                    <TableCell>
                                      <Typography variant="body2" fontWeight={600}>
                                        {tx.transactionType === 'deduct' ? '-' : '+'}{tx.creditsChanged}
                                      </Typography>
                                    </TableCell>
                                    <TableCell>{tx.reason}</TableCell>
                                    <TableCell>{tx.notes || '-'}</TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        ) : (
                          <Typography variant="body2" color="text.secondary">
                            No transactions for this idea
                          </Typography>
                        )}
                      </AccordionDetails>
                    </Accordion>
                  ))}
                </Box>
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="body1" color="text.secondary">
                    No ideas with AI credit usage yet
                  </Typography>
                </Box>
              )}
            </Box>
          )}

          {/* By Article Tab */}
          {tabValue === 1 && (
            <Box sx={{ p: 3 }}>
              {byArticle.articles?.length > 0 ? (
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Date Generated</TableCell>
                        <TableCell>Idea Title</TableCell>
                        <TableCell>Article Preview</TableCell>
                        <TableCell>Tone</TableCell>
                        <TableCell>Credits Used</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {byArticle.articles.map((article, idx) => (
                        <TableRow key={article._id} hover>
                          <TableCell>
                            {new Date(article.generatedAt).toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" fontWeight={600}>
                              {article.ideaTitle}
                            </Typography>
                            {article.ideaStatus && (
                              <Chip 
                                label={article.ideaStatus} 
                                size="small" 
                                sx={{ mt: 0.5 }}
                              />
                            )}
                          </TableCell>
                          <TableCell sx={{ maxWidth: 300 }}>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
                              {article.article?.content || article.notes || 'No preview available'}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            {article.article?.tone && (
                              <Chip label={article.article.tone} size="small" variant="outlined" />
                            )}
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={`${article.creditsUsed} credits`}
                              size="small"
                              color="error"
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="body1" color="text.secondary">
                    No articles generated yet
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
    return <CircularProgress />;
  }

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Date</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Credits Changed</TableCell>
            <TableCell>Balance Before</TableCell>
            <TableCell>Balance After</TableCell>
            <TableCell>Reason</TableCell>
            <TableCell>Notes</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {transactions.map((tx) => (
            <TableRow key={tx._id} hover>
              <TableCell>
                {new Date(tx.createdAt).toLocaleString()}
              </TableCell>
              <TableCell>
                <Chip 
                  label={tx.transactionType}
                  size="small"
                  color={tx.transactionType === 'add' ? 'success' : tx.transactionType === 'deduct' ? 'error' : 'default'}
                />
              </TableCell>
              <TableCell>
                <Typography variant="body2" fontWeight={600} color={tx.transactionType === 'add' ? 'success.main' : 'error.main'}>
                  {tx.transactionType === 'add' ? '+' : '-'}{tx.creditsChanged}
                </Typography>
              </TableCell>
              <TableCell>{tx.creditsBeforeTransaction}</TableCell>
              <TableCell>{tx.creditsAfterTransaction}</TableCell>
              <TableCell>
                <Chip label={tx.reason} size="small" variant="outlined" />
              </TableCell>
              <TableCell sx={{ maxWidth: 300 }}>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
                  {tx.notes || '-'}
                </Typography>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CreditHistory;

