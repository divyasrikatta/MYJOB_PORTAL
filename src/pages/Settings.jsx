import { useState } from "react";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Card,
  CardContent,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  ListItemIcon,
} from "@mui/material";
import {
  Person as PersonIcon,
  AccountCircle as AccountCircleIcon,
  Language as LanguageIcon,
  Settings as SettingsIcon,
  Add as AddIcon,
  Close as CloseIcon,
  YouTube as YouTubeIcon,
  Twitter as TwitterIcon,
  Instagram as InstagramIcon,
  Facebook as FacebookIcon,
} from "@mui/icons-material";

import PropTypes from 'prop-types';
import './Settings.css';
import { ProfileTab } from "../components/settings/ProfileTab";
import { AccountTab } from "../components/settings/AccountTab";
import { PersonalTab } from "../components/settings/PersonalTab";

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`settings-tabpanel-${index}`}
      aria-labelledby={`settings-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

export default function Settings() {
  const [tabValue, setTabValue] = useState(0);
  const [socialLinks, setSocialLinks] = useState([
    { id: 1, platform: "facebook", url: "" },
    { id: 2, platform: "twitter", url: "" },
    { id: 3, platform: "instagram", url: "" },
    { id: 4, platform: "youtube", url: "" },
  ]);

  const handleTabChange = (_event, newValue) => {
    setTabValue(newValue);
  };

  const handleAddLink = () => {
    setSocialLinks([
      ...socialLinks,
      { id: Date.now(), platform: "facebook", url: "" },
    ]);
  };

  const handleRemoveLink = (id) => {
    setSocialLinks(socialLinks.filter((link) => link.id !== id));
  };

  const handlePlatformChange = (id, platform) => {
    setSocialLinks(
      socialLinks.map((link) =>
        link.id === id ? { ...link, platform } : link
      )
    );
  };

  const handleUrlChange = (id, url) => {
    setSocialLinks(
      socialLinks.map((link) => (link.id === id ? { ...link, url } : link))
    );
  };

  return (
    <Box>
      <Typography variant="h4" className="page-title">
        Settings
      </Typography>

      <Card>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab icon={<PersonIcon />} label="Personal" iconPosition="start" />
            <Tab icon={<AccountCircleIcon />} label="Profile" iconPosition="start" />
            <Tab icon={<LanguageIcon />} label="Social Links" iconPosition="start" />
            <Tab icon={<SettingsIcon />} label="Account Setting" iconPosition="start" />
          </Tabs>
        </Box>

        <CardContent>
          <TabPanel value={tabValue} index={0}>
            <PersonalTab />
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <ProfileTab />
          </TabPanel>
        
          <TabPanel value={tabValue} index={2}>
            <Box sx={{ maxWidth: 800 }}>
              {socialLinks.map((link, index) => (
                <Box key={link.id} sx={{ mb: 2, display: "flex", gap: 2, alignItems: "center" }}>
                  <FormControl sx={{ minWidth: 200 }}>
                    <InputLabel>Social Link {index + 1}</InputLabel>
                    <Select 
                      value={link.platform} 
                      onChange={(e) => handlePlatformChange(link.id, e.target.value)}
                      label={`Social Link ${index + 1}`}
                    >
                      <MenuItem value="facebook">
                        <ListItemIcon>
                          <FacebookIcon fontSize="small" />
                        </ListItemIcon>
                        Facebook
                      </MenuItem>
                      <MenuItem value="twitter">
                        <ListItemIcon>
                          <TwitterIcon fontSize="small" />
                        </ListItemIcon>
                        Twitter
                      </MenuItem>
                      <MenuItem value="instagram">
                        <ListItemIcon>
                          <InstagramIcon fontSize="small" />
                        </ListItemIcon>
                        Instagram
                      </MenuItem>
                      <MenuItem value="youtube">
                        <ListItemIcon>
                          <YouTubeIcon fontSize="small" />
                        </ListItemIcon>
                        Youtube
                      </MenuItem>
                      <MenuItem value="linkedin">LinkedIn</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField 
                    fullWidth 
                    placeholder="Profile link/url..." 
                    value={link.url}
                    onChange={(e) => handleUrlChange(link.id, e.target.value)}
                  />
                  <IconButton onClick={() => handleRemoveLink(link.id)}>
                    <CloseIcon />
                  </IconButton>
                </Box>
              ))}
              
              <Button
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={handleAddLink}
                fullWidth
                sx={{ mb: 3 }}
              >
                Add New Social Link
              </Button>
              <Button variant="contained" size="large">
                Save Changes
              </Button>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={3}>
            <AccountTab />
          </TabPanel>
          
        </CardContent>
      </Card>
    </Box>
  );
}
