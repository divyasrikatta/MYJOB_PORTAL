import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography, Button } from '@mui/material';
import { 
  LayoutDashboard, 
  User, 
  Plus, 
  Briefcase, 
  Bookmark, 
  CreditCard, 
  Building2, 
  Settings,
  LogOut 
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import './EmployeeDashboard.css';

const EmployerDashboard = () => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/find-employers/dashboard/overview' },
    { icon: User, label: 'Employers Profile', path: '/find-employers/profile' },
    { icon: Plus, label: 'Post a Job', path: '/find-employers/post-job' },
    { icon: Briefcase, label: 'My Jobs', path: '/find-employers/my-jobs' },
    { icon: Bookmark, label: 'Saved Candidate', path: '/find-employers/saved' },
    { icon: CreditCard, label: 'Plans & Billing', path: '/find-employers/plans' },
    { icon: Building2, label: 'All Companies', path: '/find-employers/companies' },
    { icon: Settings, label: 'Settings', path: '/find-employers/settings' },
  ];

  return (
    <Box className="sidebar-container" >
      <Typography variant="caption" className="sidebar-menu-title">
        Employers Dashboard
      </Typography>

      <List className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <ListItemButton
              key={item.path}
              component={Link}
              to={item.path}
              className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>
                <Icon size={20} />
              </ListItemIcon>
              <ListItemText 
                primary={item.label}
                primaryTypographyProps={{
                  className: 'sidebar-nav-text',
                  fontWeight: isActive ? 600 : 400
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Box sx={{ px: 3, pt: 2, borderTop: '1px solid', borderColor: 'hsl(var(--border))' }}>
        <Button
          startIcon={<LogOut size={18} />}
          sx={{
            color: 'hsl(var(--muted-foreground))',
            textTransform: 'none',
            justifyContent: 'flex-start',
            width: '100%',
            fontSize: '0.9rem',
            '&:hover': {
              backgroundColor: 'hsl(var(--secondary))'
            }
          }}
        >
          Log-out
        </Button>
      </Box>
    </Box>
  );
};

export default EmployerDashboard;
