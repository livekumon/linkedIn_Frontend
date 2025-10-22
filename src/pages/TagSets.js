import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  TextField,
  Chip,
  Alert,
  CircularProgress,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Switch,
  FormControlLabel,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Divider,
  Paper,
  Stack,
  Tooltip,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Star,
  StarBorder,
  Tag,
  AlternateEmail,
  Close,
  Info,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';
import { tagSetAPI } from '../services/tagSetService';

const TagSets = () => {
  const navigate = useNavigate();
  const [tagSets, setTagSets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [hasPro, setHasPro] = useState(false);
  const [canCreate, setCanCreate] = useState(true);
  
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTagSet, setEditingTagSet] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    hashtags: [],
    mentions: [],
    isDefault: false,
  });
  
  const [hashtagInput, setHashtagInput] = useState('');
  const [mentionInput, setMentionInput] = useState('');

  useEffect(() => {
    fetchTagSets();
  }, []);

  const fetchTagSets = async () => {
    try {
      setLoading(true);
      const [tagSetsRes, defaultRes] = await Promise.all([
        tagSetAPI.getAllTagSets(),
        tagSetAPI.getDefaultTagSet()
      ]);
      
      setTagSets(tagSetsRes.data.data.tagSets || []);
      setHasPro(tagSetsRes.data.data.hasPro || false);
      setCanCreate(tagSetsRes.data.data.canCreate !== undefined ? tagSetsRes.data.data.canCreate : true);
      setError('');
    } catch (err) {
      console.error('Failed to fetch tagsets:', err);
      setError('Failed to load hashtag sets');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (tagSet = null) => {
    if (tagSet) {
      setEditingTagSet(tagSet);
      setFormData({
        name: tagSet.name,
        description: tagSet.description || '',
        hashtags: tagSet.hashtags || [],
        mentions: tagSet.mentions || [],
        isDefault: tagSet.isDefault,
      });
    } else {
      setEditingTagSet(null);
      setFormData({
        name: '',
        description: '',
        hashtags: [],
        mentions: [],
        isDefault: false,
      });
    }
    setHashtagInput('');
    setMentionInput('');
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingTagSet(null);
  };

  const handleAddHashtag = () => {
    if (!hashtagInput.trim()) return;
    
    let tag = hashtagInput.trim();
    if (!tag.startsWith('#')) {
      tag = '#' + tag;
    }
    
    // Remove spaces and special chars except underscore
    tag = tag.replace(/[^#a-zA-Z0-9_]/g, '');
    
    if (tag.length > 1 && !formData.hashtags.includes(tag)) {
      setFormData(prev => ({
        ...prev,
        hashtags: [...prev.hashtags, tag]
      }));
    }
    setHashtagInput('');
  };

  const handleAddMention = () => {
    if (!mentionInput.trim()) return;
    
    let mention = mentionInput.trim();
    if (!mention.startsWith('@')) {
      mention = '@' + mention;
    }
    
    // Remove spaces and special chars except underscore and dash
    mention = mention.replace(/[^@a-zA-Z0-9_-]/g, '');
    
    if (mention.length > 1 && !formData.mentions.includes(mention)) {
      setFormData(prev => ({
        ...prev,
        mentions: [...prev.mentions, mention]
      }));
    }
    setMentionInput('');
  };

  const handleRemoveHashtag = (tag) => {
    setFormData(prev => ({
      ...prev,
      hashtags: prev.hashtags.filter(h => h !== tag)
    }));
  };

  const handleRemoveMention = (mention) => {
    setFormData(prev => ({
      ...prev,
      mentions: prev.mentions.filter(m => m !== mention)
    }));
  };

  const handleSave = async () => {
    if (!hasPro) {
      setError('TagSets are a Pro feature. Please upgrade to Pro plan.');
      setTimeout(() => setError(''), 5000);
      return;
    }

    try {
      if (editingTagSet) {
        await tagSetAPI.updateTagSet(editingTagSet._id, formData);
        setSuccess('TagSet updated successfully');
      } else {
        await tagSetAPI.createTagSet(formData);
        setSuccess('TagSet created successfully');
      }
      
      handleCloseDialog();
      fetchTagSets();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save tagset');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleSetDefault = async (id) => {
    if (!hasPro) {
      setError('Default tagsets are a Pro feature. Please upgrade to Pro plan.');
      setTimeout(() => setError(''), 5000);
      return;
    }
    
    try {
      await tagSetAPI.setDefaultTagSet(id);
      setSuccess('Default tagset updated');
      fetchTagSets();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to set default tagset');
      setTimeout(() => setError(''), 5000);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this tag set?')) return;
    
    try {
      await tagSetAPI.deleteTagSet(id);
      setSuccess('TagSet deleted successfully');
      fetchTagSets();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to delete tagset');
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <MainLayout>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Hashtags & Mentions
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Create reusable sets of hashtags and user mentions for your posts
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => handleOpenDialog()}
            disabled={!canCreate}
          >
            Create Tag Set
          </Button>
        </Box>

        {!hasPro && (
          <Alert 
            severity="info" 
            icon={<Info />}
            action={
              <Button color="inherit" size="small" onClick={() => navigate('/subscriptions')}>
                Upgrade to Pro
              </Button>
            }
            sx={{ mb: 2 }}
          >
            <strong>Pro Feature:</strong> Set a default tag set for automatic insertion. All users can create tag sets, but only Pro and Enterprise users can set defaults!
          </Alert>
        )}

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        {loading ? (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : tagSets.length > 0 ? (
          <Grid container spacing={3}>
            {tagSets.map((tagSet) => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} key={tagSet._id}>
                <Card sx={{ 
                  borderRadius: 2, 
                  border: '1px solid', 
                  borderColor: tagSet.isDefault ? 'primary.main' : 'divider',
                  height: '100%',
                  bgcolor: tagSet.isDefault ? 'primary.lighter' : 'background.paper'
                }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box sx={{ flex: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <Typography variant="h6" fontWeight={600}>
                            {tagSet.name}
                          </Typography>
                          {tagSet.isDefault && (
                            <Chip label="Default" size="small" color="primary" />
                          )}
                        </Box>
                        {tagSet.description && (
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                            {tagSet.description}
                          </Typography>
                        )}
                      </Box>
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        <Tooltip title={tagSet.isDefault ? "Already default" : "Set as default"}>
                          <span>
                            <IconButton
                              size="small"
                              onClick={() => handleSetDefault(tagSet._id)}
                              disabled={tagSet.isDefault}
                            >
                              {tagSet.isDefault ? <Star color="primary" /> : <StarBorder />}
                            </IconButton>
                          </span>
                        </Tooltip>
                        <IconButton size="small" onClick={() => handleOpenDialog(tagSet)}>
                          <Edit fontSize="small" />
                        </IconButton>
                        <IconButton size="small" onClick={() => handleDelete(tagSet._id)} color="error">
                          <Delete fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    {/* Hashtags */}
                    {tagSet.hashtags && tagSet.hashtags.length > 0 && (
                      <Box sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                          <Tag sx={{ fontSize: 16, color: 'primary.main' }} />
                          <Typography variant="caption" fontWeight={600} color="text.secondary">
                            Hashtags ({tagSet.hashtags.length})
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {tagSet.hashtags.map((tag, idx) => (
                            <Chip key={idx} label={tag} size="small" color="primary" variant="outlined" />
                          ))}
                        </Box>
                      </Box>
                    )}

                    {/* Mentions */}
                    {tagSet.mentions && tagSet.mentions.length > 0 && (
                      <Box sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                          <AlternateEmail sx={{ fontSize: 16, color: 'secondary.main' }} />
                          <Typography variant="caption" fontWeight={600} color="text.secondary">
                            Mentions ({tagSet.mentions.length})
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {tagSet.mentions.map((mention, idx) => (
                            <Chip key={idx} label={mention} size="small" color="secondary" variant="outlined" />
                          ))}
                        </Box>
                      </Box>
                    )}

                    {/* Usage Stats */}
                    <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                      <Typography variant="caption" color="text.secondary">
                        Used {tagSet.usageCount || 0} times
                        {tagSet.lastUsedAt && ` • Last used ${new Date(tagSet.lastUsedAt).toLocaleDateString()}`}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Paper sx={{ p: 6, textAlign: 'center', bgcolor: 'background.default' }}>
            <Tag sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No Tag Sets Yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Create your first tag set to organize hashtags and mentions
            </Typography>
            {hasPro && (
              <Button variant="contained" startIcon={<Add />} onClick={() => handleOpenDialog()}>
                Create Your First Tag Set
              </Button>
            )}
          </Paper>
        )}

        {/* Create/Edit Dialog */}
        <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="md" fullWidth>
          <DialogTitle>
            {editingTagSet ? 'Edit Tag Set' : 'Create New Tag Set'}
          </DialogTitle>
          <DialogContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 2 }}>
              <TextField
                label="Tag Set Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                fullWidth
                required
                placeholder="e.g., Tech & Innovation, Marketing, Personal Brand"
              />
              
              <TextField
                label="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                fullWidth
                multiline
                rows={2}
                placeholder="Optional description"
              />

              {/* Hashtags Section */}
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Tag sx={{ color: 'primary.main' }} />
                  <Typography variant="subtitle2" fontWeight={600}>
                    Hashtags
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter hashtag (e.g., AI, Technology)"
                    value={hashtagInput}
                    onChange={(e) => setHashtagInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddHashtag()}
                  />
                  <Button variant="outlined" onClick={handleAddHashtag}>
                    Add
                  </Button>
                </Box>
                {formData.hashtags.length > 0 && (
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
                    {formData.hashtags.map((tag, idx) => (
                      <Chip
                        key={idx}
                        label={tag}
                        onDelete={() => handleRemoveHashtag(tag)}
                        color="primary"
                        size="small"
                      />
                    ))}
                  </Box>
                )}
              </Box>

              {/* Mentions Section */}
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <AlternateEmail sx={{ color: 'secondary.main' }} />
                  <Typography variant="subtitle2" fontWeight={600}>
                    User Mentions
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter username (e.g., billgates, elonmusk)"
                    value={mentionInput}
                    onChange={(e) => setMentionInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddMention()}
                  />
                  <Button variant="outlined" onClick={handleAddMention}>
                    Add
                  </Button>
                </Box>
                {formData.mentions.length > 0 && (
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
                    {formData.mentions.map((mention, idx) => (
                      <Chip
                        key={idx}
                        label={mention}
                        onDelete={() => handleRemoveMention(mention)}
                        color="secondary"
                        size="small"
                      />
                    ))}
                  </Box>
                )}
              </Box>

              <FormControlLabel
                control={
                  <Switch
                    checked={formData.isDefault}
                    onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                  />
                }
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <span>Set as default tag set</span>
                    <Typography variant="caption" color="text.secondary">
                      (Auto-applies when posting)
                    </Typography>
                  </Box>
                }
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button 
              onClick={handleSave} 
              variant="contained"
              disabled={!formData.name}
            >
              {editingTagSet ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </MainLayout>
  );
};

export default TagSets;

