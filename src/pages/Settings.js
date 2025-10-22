import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  FormControl,
  FormLabel,
  RadioGroup,
  Radio,
  TextField,
  Button,
  Alert,
  Divider,
  Card,
  CardContent,
} from '@mui/material';
import { Settings as SettingsIcon, Save, RestartAlt } from '@mui/icons-material';
import MainLayout from '../components/Layout/MainLayout';

const API_URLS = {
  production: 'https://linkedinautopost-6ppow.ondigitalocean.app/api',
  local: 'http://localhost:3000/api',
  docker: 'http://localhost:5001/api',
};

const Settings = () => {
  const [apiMode, setApiMode] = useState('production');
  const [customUrl, setCustomUrl] = useState('');
  const [savedMessage, setSavedMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // Determine default based on environment
    const isLocalhost = window.location.hostname === 'localhost' || 
      window.location.hostname === '127.0.0.1';
    const defaultMode = isLocalhost ? 'local' : 'production';
    
    // Load saved settings from localStorage
    const savedMode = localStorage.getItem('apiMode') || defaultMode;
    const savedCustomUrl = localStorage.getItem('customApiUrl') || '';
    setApiMode(savedMode);
    setCustomUrl(savedCustomUrl);
  }, []);

  const handleSave = () => {
    try {
      localStorage.setItem('apiMode', apiMode);
      if (apiMode === 'custom') {
        if (!customUrl) {
          setError('Please enter a custom API URL');
          return;
        }
        localStorage.setItem('customApiUrl', customUrl);
      }
      
      setSavedMessage('Settings saved! Please refresh the page for changes to take effect.');
      setError('');
      
      // Clear message after 5 seconds
      setTimeout(() => setSavedMessage(''), 5000);
    } catch (err) {
      setError('Failed to save settings');
    }
  };

  const handleReset = () => {
    localStorage.removeItem('apiMode');
    localStorage.removeItem('customApiUrl');
    setApiMode('production');
    setCustomUrl('');
    setSavedMessage('Settings reset! Please refresh the page.');
    setTimeout(() => setSavedMessage(''), 5000);
  };

  const getCurrentApiUrl = () => {
    if (apiMode === 'custom') {
      return customUrl || 'Not set';
    }
    return API_URLS[apiMode];
  };

  return (
    <MainLayout>
      <Container maxWidth="md">
        <Box sx={{ py: 4 }}>
          {/* Header */}
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
            <SettingsIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
            <Box>
              <Typography variant="h4" fontWeight={700}>
                Settings
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Configure your application preferences
              </Typography>
            </Box>
          </Box>

          {/* Messages */}
          {savedMessage && (
            <Alert severity="success" sx={{ mb: 3 }}>
              {savedMessage}
            </Alert>
          )}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* API Configuration */}
          <Paper sx={{ p: 4, mb: 3 }}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 3 }}>
              API Configuration
            </Typography>

            <FormControl component="fieldset" sx={{ width: '100%' }}>
              <FormLabel component="legend" sx={{ mb: 2 }}>
                Select API Environment
              </FormLabel>
              <RadioGroup
                value={apiMode}
                onChange={(e) => setApiMode(e.target.value)}
              >
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                  }}
                >
                  <Card
                    variant="outlined"
                    sx={{
                      cursor: 'pointer',
                      border: 2,
                      borderColor: apiMode === 'production' ? 'primary.main' : 'divider',
                      bgcolor: apiMode === 'production' ? 'rgba(0, 119, 181, 0.05)' : 'transparent',
                      transition: 'all 0.3s ease',
                    }}
                    onClick={() => setApiMode('production')}
                  >
                    <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                      <Radio value="production" />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body1" fontWeight={600}>
                          Production
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {API_URLS.production}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card
                    variant="outlined"
                    sx={{
                      cursor: 'pointer',
                      border: 2,
                      borderColor: apiMode === 'local' ? 'primary.main' : 'divider',
                      bgcolor: apiMode === 'local' ? 'rgba(0, 119, 181, 0.05)' : 'transparent',
                      transition: 'all 0.3s ease',
                    }}
                    onClick={() => setApiMode('local')}
                  >
                    <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                      <Radio value="local" />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body1" fontWeight={600}>
                          Local Development
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {API_URLS.local}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card
                    variant="outlined"
                    sx={{
                      cursor: 'pointer',
                      border: 2,
                      borderColor: apiMode === 'docker' ? 'primary.main' : 'divider',
                      bgcolor: apiMode === 'docker' ? 'rgba(0, 119, 181, 0.05)' : 'transparent',
                      transition: 'all 0.3s ease',
                    }}
                    onClick={() => setApiMode('docker')}
                  >
                    <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                      <Radio value="docker" />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body1" fontWeight={600}>
                          Docker (Local)
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {API_URLS.docker}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card
                    variant="outlined"
                    sx={{
                      cursor: 'pointer',
                      border: 2,
                      borderColor: apiMode === 'custom' ? 'primary.main' : 'divider',
                      bgcolor: apiMode === 'custom' ? 'rgba(0, 119, 181, 0.05)' : 'transparent',
                      transition: 'all 0.3s ease',
                    }}
                    onClick={() => setApiMode('custom')}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Radio value="custom" />
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body1" fontWeight={600}>
                            Custom URL
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Enter your own API endpoint
                          </Typography>
                        </Box>
                      </Box>
                      {apiMode === 'custom' && (
                        <TextField
                          fullWidth
                          size="small"
                          label="Custom API URL"
                          placeholder="https://your-api.example.com/api"
                          value={customUrl}
                          onChange={(e) => setCustomUrl(e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          sx={{ ml: 5 }}
                        />
                      )}
                    </CardContent>
                  </Card>
                </Box>
              </RadioGroup>
            </FormControl>

            <Divider sx={{ my: 3 }} />

            {/* Current Configuration */}
            <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2, mb: 3 }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                Current API URL:
              </Typography>
              <Typography variant="body1" fontWeight={600} sx={{ wordBreak: 'break-all' }}>
                {getCurrentApiUrl()}
              </Typography>
            </Box>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="contained"
                startIcon={<Save />}
                onClick={handleSave}
                sx={{ flex: 1 }}
              >
                Save Settings
              </Button>
              <Button
                variant="outlined"
                startIcon={<RestartAlt />}
                onClick={handleReset}
              >
                Reset to Default
              </Button>
            </Box>
          </Paper>

          {/* Information Box */}
          <Paper sx={{ p: 3, bgcolor: 'info.lighter' }}>
            <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
              ℹ️ Important Notes:
            </Typography>
            <Typography variant="body2" color="text.secondary" component="div">
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                <li>Changes will take effect after refreshing the page</li>
                <li>When running on localhost, defaults to Local (port 3000)</li>
                <li>When deployed to production domain, defaults to Production</li>
                <li>Local development requires the backend running on port 3000 (npm run dev)</li>
                <li>Docker requires backend running in Docker container on port 5001</li>
                <li>Custom URLs should include the full path including /api</li>
              </ul>
            </Typography>
          </Paper>
        </Box>
      </Container>
    </MainLayout>
  );
};

export default Settings;

