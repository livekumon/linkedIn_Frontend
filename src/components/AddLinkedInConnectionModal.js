import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  LinkedIn,
  CheckCircle,
  Security,
  PersonAdd,
} from '@mui/icons-material';

const AddLinkedInConnectionModal = ({ open, onClose, onConnect }) => {
  const handleConnect = () => {
    onConnect();
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <LinkedIn sx={{ fontSize: 40, color: '#0077B5' }} />
          <Box>
            <Typography variant="h6" fontWeight={600}>
              Add LinkedIn Connection
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Connect a new LinkedIn account to publish content
            </Typography>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ mb: 3 }}>
          <Typography variant="body1" sx={{ mb: 2 }}>
            You'll be redirected to LinkedIn to authorize this connection.
          </Typography>

          <List dense>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" />
              </ListItemIcon>
              <ListItemText 
                primary="Login with your LinkedIn credentials"
                secondary="Use the email and password for the LinkedIn account you want to connect"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <Security color="primary" />
              </ListItemIcon>
              <ListItemText 
                primary="Authorize the app"
                secondary="Grant permission to post on your behalf"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <PersonAdd color="success" />
              </ListItemIcon>
              <ListItemText 
                primary="Connection saved"
                secondary="You'll be redirected back and can start publishing"
              />
            </ListItem>
          </List>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box 
          sx={{ 
            p: 2, 
            bgcolor: 'warning.lighter', 
            borderRadius: 2,
            border: '1px solid',
            borderColor: 'warning.light',
          }}
        >
          <Typography variant="body2" fontWeight={600} color="warning.dark" sx={{ mb: 1 }}>
            ⚠️ Important Notes:
          </Typography>
          <Typography variant="body2" color="text.secondary">
            • You'll need LinkedIn account credentials (not Google)
            <br />
            • Make sure you have the correct LinkedIn account open
            <br />
            • You can add multiple LinkedIn profiles
            <br />
            • Each connection is stored securely with your user account
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} variant="outlined">
          Cancel
        </Button>
        <Button 
          onClick={handleConnect} 
          variant="contained"
          startIcon={<LinkedIn />}
          sx={{
            background: 'linear-gradient(135deg, #0077B5 0%, #00A3E0 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #005885 0%, #0088CC 100%)',
            },
          }}
        >
          Connect to LinkedIn
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddLinkedInConnectionModal;

