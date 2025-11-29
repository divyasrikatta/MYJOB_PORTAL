import { useState } from "react";
import { Box, Drawer } from "@mui/material";
import PropTypes from 'prop-types';
import './EmployeeDashboard.css';
import EmployeeTopNav from './EmployeeTopNav';
import EmployeeSecond from './EmployeeSecond';
import EmployeeDashboard from './EmployeeDashboard';

const drawerWidth = 280;

export default function EmployeeLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box className="dashboard-layout-root">
      <Box className="dashboard-header-columns">
        <EmployeeTopNav />
        <EmployeeSecond onMenuToggle={handleDrawerToggle} />
      </Box>

      <Box className="dashboard-content-wrapper">
        <Box
          component="nav"
          sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
        >
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true,
            }}
            sx={{
              display: { xs: "block", md: "none" },
              "& .MuiDrawer-paper": {
                boxSizing: "border-box",
                width: drawerWidth,
              },
            }}
          >
            <EmployeeDashboard />
          </Drawer>
          <Drawer
            variant="permanent"
            sx={{
              display: { xs: "none", md: "block" },
              "& .MuiDrawer-paper": {
                boxSizing: "border-box",
                width: drawerWidth,
              },
            }}
            open
          >
            <EmployeeDashboard />
          </Drawer>
        </Box>

        <Box
          component="main"
          className="dashboard-main"
          sx={{
            flexGrow: 1,
            p: 3,
            width: { md: `calc(100% - ${drawerWidth}px)` },
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}

EmployeeLayout.propTypes = {
  children: PropTypes.node,
};

