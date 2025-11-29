import PropTypes from "prop-types";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Typography,
  Badge,
  Avatar,
  Button,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Notifications as NotificationsIcon,
  Work as WorkIcon,
} from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import "./EmployeeSecond.css";

export default function EmployeeSecond({ onMenuToggle }) {
  return (
    <AppBar position="fixed" elevation={0} className="secondary-header-appbar">
      <Toolbar className="secondary-header-toolbar">
        <IconButton
          color="inherit"
          edge="start"
          onClick={onMenuToggle}
          className="secondary-header-menuButton"
        >
          <MenuIcon />
        </IconButton>

        <Button
          component={RouterLink}
          to="/myjob"
          className="secondary-header-brandButton"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            color: "inherit",
            textTransform: "none",
            padding: 0,
            minWidth: 0,
          }}
        >
          <WorkIcon className="secondary-header-brandIcon" />
          <Typography variant="h6" fontWeight={600}>
            MyJob
          </Typography>
        </Button>

        <Box sx={{ flex: 1 }} />

        <Box className="secondary-header-actions">
          <IconButton color="inherit">
            <Badge badgeContent={1} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
          <Button
            component={RouterLink}
            to="/find-employers/post-job/form"
            variant="outlined"
            sx={{
              borderColor: "#1366d9",
              color: "#1366d9",
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "8px",
              padding: "8px 16px",
              "&:hover": {
                borderColor: "#0D4FB3",
                color: "#0D4FB3",
                backgroundColor: "rgba(19, 102, 217, 0.04)",
              },
            }}
          >
            Post A Job
          </Button>
          <Avatar sx={{ width: 32, height: 32, bgcolor: "grey.300" }}>U</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

EmployeeSecond.propTypes = {
  onMenuToggle: PropTypes.func,
};

