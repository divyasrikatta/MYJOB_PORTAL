import { Box, Typography, TextField, Button, Paper, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Menu, MenuItem } from '@mui/material';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import CloseIcon from '@mui/icons-material/Close';
import LinkIcon from '@mui/icons-material/Link';
import { useState, useRef } from 'react';
import './PersonalTab.css';

const initialResumes = [
  { name: 'Professional Resume', size: '3.5 MB' },
  { name: 'Product Designer', size: '4.7 MB' },
  { name: 'Visual Designer', size: '1.3 MB' },
];

export const PersonalTab = () => {
  const [resumes, setResumes] = useState(initialResumes);
  const [openDialog, setOpenDialog] = useState(false);
  const [resumeName, setResumeName] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedResumeIndex, setSelectedResumeIndex] = useState(null);
  const [profilePicture, setProfilePicture] = useState(null);
  const [selectedResumeFile, setSelectedResumeFile] = useState(null);
  
  const profilePictureInputRef = useRef(null);
  const resumeFileInputRef = useRef(null);

  const handleMenuOpen = (event, index) => {
    setAnchorEl(event.currentTarget);
    setSelectedResumeIndex(index);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedResumeIndex(null);
  };

  const handleEditResume = () => {
    console.log('Edit resume:', selectedResumeIndex);
    handleMenuClose();
  };

  const handleDeleteResume = () => {
    if (selectedResumeIndex !== null) {
      setResumes(resumes.filter((_, index) => index !== selectedResumeIndex));
    }
    handleMenuClose();
  };

  const handleProfilePictureClick = () => {
    profilePictureInputRef.current?.click();
  };

  const handleProfilePictureChange = (event) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfilePicture(e.target?.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResumeFileClick = () => {
    resumeFileInputRef.current?.click();
  };

  const handleResumeFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setSelectedResumeFile(file);
    } else {
      alert('Please select a PDF file');
    }
  };

  const handleAddResume = () => {
    if (resumeName.trim() && selectedResumeFile) {
      const fileSizeMB = (selectedResumeFile.size / (1024 * 1024)).toFixed(1);
      setResumes([...resumes, { name: resumeName, size: `${fileSizeMB} MB` }]);
      setResumeName('');
      setSelectedResumeFile(null);
      setOpenDialog(false);
    }
  };

  return (
    <Box>
      <Typography variant="h6" className="personal-tab-section-title">
        Basic Information
      </Typography>

      <Box className="personal-tab-basic-info">
        <Box className="personal-tab-profile-picture">
          <Typography variant="body2" className="personal-tab-label">
            Profile Picture
          </Typography>
          <input
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            ref={profilePictureInputRef}
            onChange={handleProfilePictureChange}
          />
          <Paper 
            elevation={0} 
            className="personal-tab-upload-box"
            onClick={handleProfilePictureClick}
            style={{ cursor: 'pointer' }}
          >
            {profilePicture ? (
              <Box className="personal-tab-profile-preview">
                <img src={profilePicture} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
              </Box>
            ) : (
              <>
                <Box className="personal-tab-upload-icon">
                  <CloudUploadOutlinedIcon />
                </Box>
                <Typography variant="body2" className="personal-tab-upload-title">
                  Browse photo
                </Typography>
                <Typography variant="caption" className="personal-tab-upload-subtitle">
                  or drop here
                </Typography>
                <Typography variant="caption" className="personal-tab-upload-subtitle-small">
                  A photo larger than 400 pixels work best. Max photo size 5 MB.
                </Typography>
              </>
            )}
          </Paper>
        </Box>

        <Box className="personal-tab-fields">
          <Box className="personal-tab-field-group">
            <TextField label="Full name" fullWidth variant="outlined" />
          </Box>
          <Box className="personal-tab-field-group">
            <TextField label="Title/headline" fullWidth variant="outlined" />
          </Box>
          <Box className="personal-tab-field-group">
            <TextField label="Experience" select fullWidth SelectProps={{ native: true }}>
              <option value=""></option>
              <option value="0-1">0-1 years</option>
              <option value="1-3">1-3 years</option>
              <option value="3-5">3-5 years</option>
              <option value="5+">5+ years</option>
            </TextField>
          </Box>
          <Box className="personal-tab-field-group">
            <TextField label="Educations" select fullWidth SelectProps={{ native: true }}>
              <option value=""></option>
              <option value="bachelor">Bachelor's Degree</option>
              <option value="master">Master's Degree</option>
              <option value="phd">PhD</option>
            </TextField>
          </Box>
          <Box className="personal-tab-field-group-full">
            <TextField 
              label="Personal Website" 
              fullWidth 
              placeholder="Website url..." 
              variant="outlined"
              InputProps={{
                startAdornment: <LinkIcon className="personal-tab-link-icon" />
              }}
            />
          </Box>
        </Box>
      </Box>

      <Button variant="contained" className="personal-tab-button">
        Save Changes
      </Button>

      <Box className="personal-tab-resume-section">
        <Typography variant="h6" className="personal-tab-section-title">
          Your Cv/Resume
        </Typography>

        <Box className="personal-tab-resume-list">
          {resumes.map((resume, index) => (
            <Paper key={index} elevation={0} className="personal-tab-resume-card">
              <Box className="personal-tab-resume-info">
                <Box className="personal-tab-resume-icon">
                  <InsertDriveFileOutlinedIcon />
                </Box>
                <Box>
                  <Typography variant="body1" className="personal-tab-resume-name">
                    {resume.name}
                  </Typography>
                  <Typography variant="body2" className="personal-tab-resume-size">
                    {resume.size}
                  </Typography>
                </Box>
              </Box>

              <IconButton 
                size="small" 
                className="personal-tab-menu-button"
                onClick={(e) => handleMenuOpen(e, index)}
              >
                <MoreHorizIcon />
              </IconButton>
            </Paper>
          ))}
        </Box>

        <Paper 
          elevation={0} 
          className="personal-tab-add-resume-box"
          onClick={() => setOpenDialog(true)}
        >
          <AddCircleOutlineIcon className="personal-tab-add-icon" />
          <Typography variant="body1" className="personal-tab-add-title">
            Add Cv/Resume
          </Typography>
          <Typography variant="body2" className="personal-tab-add-subtitle">
            Browse file or drop here. only pdf
          </Typography>
        </Paper>
      </Box>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        className="personal-tab-menu"
      >
        <MenuItem onClick={handleEditResume} className="personal-tab-menu-item-edit">
          Edit Resume
        </MenuItem>
        <MenuItem onClick={handleDeleteResume} className="personal-tab-menu-item-delete">
          Delete
        </MenuItem>
      </Menu>

      <Dialog 
        open={openDialog} 
        onClose={() => setOpenDialog(false)}
        maxWidth="sm"
        fullWidth
        className="personal-tab-dialog"
      >
        <DialogTitle className="personal-tab-dialog-title">
          Add Cv/Resume
          <IconButton
            className="personal-tab-dialog-close"
            onClick={() => setOpenDialog(false)}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent className="personal-tab-dialog-content">
          <Box className="personal-tab-dialog-field">
            <TextField
              label="Cv/Resume Name"
              fullWidth
              variant="outlined"
              value={resumeName}
              onChange={(e) => setResumeName(e.target.value)}
            />
          </Box>
          <Box className="personal-tab-dialog-upload-section">
            <Typography variant="body2" className="personal-tab-dialog-upload-label">
              Upload your Cv/Resume
            </Typography>
            <input
              type="file"
              accept="application/pdf"
              style={{ display: 'none' }}
              ref={resumeFileInputRef}
              onChange={handleResumeFileChange}
            />
            <Paper 
              elevation={0} 
              className="personal-tab-dialog-upload-box"
              onClick={handleResumeFileClick}
              style={{ cursor: 'pointer' }}
            >
              {selectedResumeFile ? (
                <Box className="personal-tab-selected-file">
                  <InsertDriveFileOutlinedIcon className="personal-tab-dialog-upload-icon" />
                  <Typography variant="body2" className="personal-tab-dialog-upload-text">
                    <strong>{selectedResumeFile.name}</strong>
                  </Typography>
                  <Typography variant="caption" className="personal-tab-dialog-upload-hint">
                    {(selectedResumeFile.size / (1024 * 1024)).toFixed(2)} MB
                  </Typography>
                </Box>
              ) : (
                <>
                  <CloudUploadOutlinedIcon className="personal-tab-dialog-upload-icon" />
                  <Typography variant="body2" className="personal-tab-dialog-upload-text">
                    <strong>Browse File</strong> or drop here
                  </Typography>
                  <Typography variant="caption" className="personal-tab-dialog-upload-hint">
                    Only PDF format available. Max file size 12 MB.
                  </Typography>
                </>
              )}
            </Paper>
          </Box>
        </DialogContent>
        <DialogActions className="personal-tab-dialog-actions">
          <Button onClick={() => setOpenDialog(false)} className="personal-tab-dialog-cancel">
            Cancel
          </Button>
          <Button 
            onClick={handleAddResume} 
            variant="contained" 
            className="personal-tab-dialog-submit"
          >
            Add Cv/Resume
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
