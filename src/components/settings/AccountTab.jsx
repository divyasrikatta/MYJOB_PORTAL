import {
    Box,
    Typography,
    TextField,
    Button,
    Switch,
    FormControlLabel,
    Checkbox,
    Select,
    MenuItem,
    Divider,
  } from '@mui/material';
  import './AccountTab.css';
  
  export const AccountTab = () => {
    return (
      <Box>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Contact Info
        </Typography>
  
        <Box className="account-tab-single">
          <TextField label="Map Location" fullWidth sx={{ mb: 3 }} />
  
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'auto 1fr' }, gap: 2 }}>
            <Select defaultValue="+880" size="small" sx={{ minWidth: 120 }}>
              <MenuItem value="+880">+880</MenuItem>
              <MenuItem value="+1">+1</MenuItem>
              <MenuItem value="+44">+44</MenuItem>
            </Select>
            <TextField placeholder="Phone number.." size="small" fullWidth />
          </Box>
  
          <TextField label="Email" type="email" fullWidth sx={{ mt: 3 }} />
        </Box>
  
        <Button variant="contained" className="account-tab-button" sx={{ mb: 4 }}>
          Save Changes
        </Button>
  
        <Divider sx={{ my: 4 }} />
  
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Notification
        </Typography>
  
        <Box sx={{ mb: 4 }}>
          <FormControlLabel
            control={<Checkbox defaultChecked />}
            label="Notify me when employers shortlisted me"
            sx={{ mb: 2, display: 'block' }}
          />
          <FormControlLabel
            control={<Checkbox />}
            label="Notify me when my applied jobs are expire"
            sx={{ mb: 2, display: 'block' }}
          />
          <FormControlLabel
            control={<Checkbox defaultChecked />}
            label="Notify me when I have up to 5 job alerts"
            sx={{ mb: 2, display: 'block' }}
          />
          <FormControlLabel
            control={<Checkbox />}
            label="Notify me when employers saved my profile"
            sx={{ mb: 2, display: 'block' }}
          />
          <FormControlLabel
            control={<Checkbox defaultChecked />}
            label="Notify me when employers rejected me"
            sx={{ display: 'block' }}
          />
        </Box>
  
        <Divider sx={{ my: 4 }} />
  
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Job Alerts
        </Typography>
  
        <Box className="account-tab-grid" sx={{ mb: 4 }}>
          <TextField label="Role" placeholder="Your job roles" />
          <TextField label="Location" placeholder="City, state, country name" />
        </Box>
  
        <Button variant="contained" className="account-tab-button" sx={{ mb: 4 }}>
          Save Changes
        </Button>
  
        <Divider sx={{ my: 4 }} />
  
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Profile Privacy
        </Typography>
  
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 4 }}>
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                Profile Privacy
              </Typography>
              <FormControlLabel
                control={<Switch defaultChecked />}
                label="YES"
                labelPlacement="start"
              />
            </Box>
            <Typography variant="caption" sx={{ color: 'muted.foreground' }}>
              Your profile is public now
            </Typography>
          </Box>
  
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                Resume Privacy
              </Typography>
              <FormControlLabel
                control={<Switch />}
                label="NO"
                labelPlacement="start"
              />
            </Box>
            <Typography variant="caption" sx={{ color: 'muted.foreground' }}>
              Your resume is private now
            </Typography>
          </Box>
        </Box>
  
        <Divider sx={{ my: 4 }} />
  
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Change Password
        </Typography>
  
        <Box className="account-tab-grid" sx={{ mb: 4, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' } }}>
          <TextField label="Current Password" type="password" />
          <TextField label="New Password" type="password" />
          <TextField label="Confirm Password" type="password" />
        </Box>
  
        <Button variant="contained" className="account-tab-button" sx={{ mb: 4 }}>
          Save Changes
        </Button>
  
        <Divider sx={{ my: 4 }} />
  
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          Delete Your Account
        </Typography>
  
        <Typography variant="body2" sx={{ color: 'muted.foreground', mb: 3 }}>
          If you delete your adopted account, you will no longer be able to get information about the
          matched jobs, following employers, and job alert, shortlisted jobs and more. You will be
          abandoned from all the services of Jobpilot.com.
        </Typography>
  
        <Button
          variant="outlined"
          color="error"
          sx={{
            textTransform: 'none',
            borderColor: 'destructive.DEFAULT',
            color: 'destructive.DEFAULT',
            px: 4,
            py: 1.5,
            '&:hover': {
              borderColor: 'destructive.DEFAULT',
              bgcolor: 'rgba(239, 68, 68, 0.1)',
            },
          }}
        >
          Close Account
        </Button>
      </Box>
    );
  };
  