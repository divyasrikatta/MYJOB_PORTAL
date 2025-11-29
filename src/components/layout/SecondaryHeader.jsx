import PropTypes from "prop-types";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Typography,
  Select,
  MenuItem,
  InputBase,
  Badge,
  Avatar,
  Button,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Search as SearchIcon,
  Notifications as NotificationsIcon,
  Work as WorkIcon,
} from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import "./SecondaryHeader.css";

export default function SecondaryHeader({ onMenuToggle }) {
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

        <Box className="secondary-header-searchGroup">
          <Select
            defaultValue="india"
            size="small"
            className="secondary-header-countrySelect"
          >
            <MenuItem value="india">India</MenuItem>
            <MenuItem value="usa">USA</MenuItem>
            <MenuItem value="uk">UK</MenuItem>
          </Select>

          <Box className="secondary-header-searchBox">
            <SearchIcon className="secondary-header-searchIcon" />
            <InputBase
              placeholder="Job title, keyword, company"
              className="secondary-header-input"
            />
          </Box>
        </Box>

        <Box className="secondary-header-actions">
          <IconButton color="inherit">
            <Badge badgeContent={1} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
          <Avatar sx={{ width: 32, height: 32, bgcolor: "grey.300" }}>U</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

SecondaryHeader.propTypes = {
  onMenuToggle: PropTypes.func,
};

