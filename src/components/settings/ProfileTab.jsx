import { Box, TextField, Button } from '@mui/material';
import './ProfileTab.css';

export const ProfileTab = () => {
  return (
    <Box>
      <Box className="profile-tab-grid" sx={{ mb: 3 }}>
        <TextField label="Nationality" select fullWidth SelectProps={{ native: true }}>
          <option value=""></option>
          <option value="us">United States</option>
          <option value="uk">United Kingdom</option>
          <option value="in">India</option>
        </TextField>

        <TextField
          label="Date of Birth"
          type="date"
          fullWidth
          InputLabelProps={{ shrink: true }}
        />
      </Box>

      <Box className="profile-tab-grid" sx={{ mb: 3 }}>
        <TextField label="Gender" select fullWidth SelectProps={{ strink: true }}>
          <option value=""></option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </TextField>

        <TextField label="Marital Status" select fullWidth SelectProps={{ native: true }}>
          <option value=""></option>
          <option value="single">Single</option>
          <option value="married">Married</option>
        </TextField>
      </Box>

      <Box className="profile-tab-grid" sx={{ mb: 3 }}>
        <TextField label="Education" select fullWidth ={{ native: true }}>
          <option value=""></option>
          <option value="bachelor">Bachelor's Degree</option>
          <option value="master">Master's Degree</option>
        </TextField>

        <TextField label="Experience" select fullWidth SelectProps={{ native: true }}>
          <option value=""></option>
          <option value="0-1">0-1 years</option>
          <option value="1-3">1-3 years</option>
          <option value="3-5">3-5 years</option>
        </TextField>
      </Box>

      <Box className="profile-tab-bio">
        <TextField
          label="Biography"
          multiline
          rows={6}
          fullWidth
          placeholder="Write down your biography here. Let the employers know who you are..."
        />
      </Box>

      <Button variant="contained" className="profile-tab-button">
        Save Changes
      </Button>
    </Box>
  );
};
