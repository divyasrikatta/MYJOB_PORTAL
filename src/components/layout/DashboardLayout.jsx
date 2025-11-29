import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Box,
  Drawer,
  List,
  Typography,
  Divider,
  Badge,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Work as WorkIcon,
  Bookmark as BookmarkIcon,
  NotificationsActive as NotificationsActiveIcon,
  Settings as SettingsIcon,
  ExitToApp as ExitToAppIcon,
} from "@mui/icons-material";

import PropTypes from 'prop-types';
import './DashboardLayout.css';
import TopNav from './TopNav';
import SecondaryHeader from './SecondaryHeader';

const drawerWidth = 280;

const menuItems = [
  { text: "Overview", icon: <DashboardIcon />, path: "/overview" },
  { text: "Applied Jobs", icon: <WorkIcon />, path: "/applied-jobs" },
  { text: "Favorite Jobs", icon: <BookmarkIcon />, path: "/favorite-jobs" },
  { text: "Job Alert", icon: <NotificationsActiveIcon />, path: "/job-alerts", badge: 9 },
  { text: "Settings", icon: <SettingsIcon />, path: "/settings" },
];
export default function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const handleDrawerToggle = () => {
  setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box className="dashboard-drawer"
    sx={{ px: 2.5, py: 1 }}
    >
      <Box sx={{ px: 2, py: 1 }}>
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          CANDIDATE DASHBOARD
        </Typography>
      </Box>
      <List>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.text} disablePadding sx={{ px: 2, mb: 0.5 }}>
              <ListItemButton
                component={Link}
                to={item.path}
                selected={isActive}
                sx={{
                  borderRadius: 1,
                  "&.Mui-selected": {
                    bgcolor: "primary.main",
                    color: "white",
                    "&:hover": {
                      bgcolor: "primary.dark",
                    },
                    "& .MuiListItemIcon-root": {
                      color: "white",
                    },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: isActive ? "white" : "text.secondary" }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
                {item.badge && (
                  <Badge badgeContent={item.badge} color="error" sx={{ mr: 1 }} />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      <Divider sx={{ mt: "auto", mx: 2 }} />
      <List>
        <ListItem disablePadding sx={{ px: 2, mt: 1 }}>
          <ListItemButton sx={{ borderRadius: 1 }}>
            <ListItemIcon sx={{ minWidth: 40, color: "text.secondary" }}>
              <ExitToAppIcon />
            </ListItemIcon>
            <ListItemText primary="Log-out" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box className="dashboard-layout-root">
      <Box className="dashboard-header-columns">
        <TopNav />
        <SecondaryHeader onMenuToggle={handleDrawerToggle} />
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
            
            {drawer}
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
            {drawer}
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

DashboardLayout.propTypes = {
  children: PropTypes.node,
};
