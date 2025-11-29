import { Box, Typography, Card, CardContent, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, IconButton, Menu, MenuItem } from '@mui/material';
import { Briefcase, Users, MoreVertical, Eye } from 'lucide-react';
import { useState } from 'react';
import './Dashboard.css';

const EmployeeOverview = () => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const jobs = [
    { title: 'UI/UX Designer', type: 'Full Time', remaining: '27 days', applications: 798, status: 'Active' },
    { title: 'Senior UX Designer', type: 'Internship', remaining: '8 days', applications: 185, status: 'Active' },
    { title: 'Technical Support Specialist', type: 'Part Time', remaining: '4 days', applications: 556, status: 'Active' },
    { title: 'Junior Graphic Designer', type: 'Full Time', remaining: '24 days', applications: 583, status: 'Active' },
    { title: 'Front End Developer', type: 'Full Time', remaining: 'Dec 7, 2019', applications: 740, status: 'Expire' },
  ];

  return (
    <Box className="dashboard-page">
        <Box className="dashboard-content">
          <Box className="dashboard-welcome">
            <Typography variant="h5" className="dashboard-title">
              Hello, Instagram
            </Typography>
            <Typography variant="body2" className="dashboard-subtitle">
              Here is your daily activities and applications
            </Typography>
          </Box>

          <Box className="dashboard-stats">
            <Card className="dashboard-stat-card-blue">
              <CardContent className="dashboard-stat-content">
                <Box>
                  <Typography variant="h4" className="dashboard-stat-number">589</Typography>
                  <Typography variant="body2" className="dashboard-stat-label">
                    Open Jobs
                  </Typography>
                </Box>
                <Box className="dashboard-stat-icon">
                  <Briefcase size={28} color="#0066FF" />
                </Box>
              </CardContent>
            </Card>

            <Card className="dashboard-stat-card-yellow">
              <CardContent className="dashboard-stat-content">
                <Box>
                  <Typography variant="h4" className="dashboard-stat-number">2,517</Typography>
                  <Typography variant="body2" className="dashboard-stat-label">
                    Saved Candidates
                  </Typography>
                </Box>
                <Box className="dashboard-stat-icon">
                  <Users size={28} color="#FFA500" />
                </Box>
              </CardContent>
            </Card>
          </Box>

          <Box className="dashboard-jobs-card">
            <Box className="dashboard-jobs-header">
              <Typography variant="h6" className="dashboard-jobs-title">
                Recently Posted Jobs
              </Typography>
              <Button className="dashboard-view-all">
                View all →
              </Button>
            </Box>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell className="dashboard-table-header">JOBS</TableCell>
                    <TableCell className="dashboard-table-header">STATUS</TableCell>
                    <TableCell className="dashboard-table-header">APPLICATIONS</TableCell>
                    <TableCell className="dashboard-table-header">ACTIONS</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {jobs.map((job, index) => (
                    <TableRow key={index} className="dashboard-table-row">
                      <TableCell>
                        <Typography variant="body2" className="dashboard-job-title">
                          {job.title}
                        </Typography>
                        <Typography variant="caption" className="dashboard-job-meta">
                          {job.type} • {job.remaining} remaining
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={job.status}
                          size="small"
                          className={job.status === 'Active' ? 'dashboard-chip-active' : 'dashboard-chip-expire'}
                        />
                      </TableCell>
                      <TableCell>
                        <Box className="dashboard-applications">
                          <Users size={16} />
                          <Typography variant="body2">{job.applications} Applications</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box className="dashboard-actions">
                          <Button
                            startIcon={<Eye size={16} />}
                            variant="contained"
                            size="small"
                            className="dashboard-view-button"
                          >
                            View Applications
                          </Button>
                          <IconButton size="small" onClick={handleMenuClick}>
                            <MoreVertical size={16} />
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              <MenuItem onClick={handleMenuClose}>
                <Typography variant="body2" className="dashboard-menu-item">Promote Job</Typography>
              </MenuItem>
              <MenuItem onClick={handleMenuClose}>
                <Typography variant="body2" className="dashboard-menu-item">View Detail</Typography>
              </MenuItem>
              <MenuItem onClick={handleMenuClose}>
                <Typography variant="body2" className="dashboard-menu-item">Mark as expired</Typography>
              </MenuItem>
            </Menu>
          </Box>
        </Box>
    </Box>
  );
};

export default EmployeeOverview;


