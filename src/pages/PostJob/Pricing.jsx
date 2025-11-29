import { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { Check } from "lucide-react";
import CheckoutDialog from "./CheckoutDialog";
import "./Pricing.css";
const Pricing = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleOpenDialog = (plan) => {
    setSelectedPlan(plan);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedPlan(null);
  };

  const plans = [
    {
      name: 'BASIC',
      price: 19,
      description: 'Praesent eget pulvinar orci. Duis ut pellentesque ligula convallis.',
      features: [
        'Post 1 Job',
        'Urgents & Featured Jobs',
        'Highlights Job with Colors',
        'Access & Saved 5 Candidates',
        '10 Days Resume Visibility',
        '24/7 Critical Support'
      ],
      recommended: false
    },
    {
      name: 'STANDARD',
      price: 39,
      description: 'Praesent eget pulvinar orci. Duis ut pellentesque ligula convallis.',
      features: [
        '3 Active Jobs',
        'Urgents & Featured Jobs',
        'Highlights Job with Colors',
        'Access & Saved 10 Candidates',
        '20 Days Resume Visibility',
        '24/7 Critical Support'
      ],
      recommended: false
    },
    {
      name: 'PREMIUM',
      price: 59,
      description: 'Praesent eget pulvinar orci. Duis ut pellentesque ligula convallis.',
      features: [
        '6 Active Jobs',
        'Urgents & Featured Jobs',
        'Highlights Job with Colors',
        'Access & Saved 20 Candidates',
        '30 Days Resume Visibility',
        '24/7 Critical Support'
      ],
      recommended: false
    }
  ];

  return (
    <Box className="pricing-page">
      <Box className="pricing-layout">
        <Box className="pricing-content">
          <Box className="pricing-header">
            <h2>POST A JOB</h2>
            <Typography variant="h5" className="pricing-title">
              Buy Premium Subscription to Post a Job
            </Typography>
            <Typography variant="body2" className="pricing-subtitle">
              Donec eu dui ut dolor commodo ornare. Sed arcu libero, malesuada quis justo sit amet, 
              varius tempus neque. Quisque tempor sem sed lorem condimentum, vel tempus lectus ultricies.
            </Typography>
          </Box>

          <Box className="pricing-grid">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`pricing-card ${plan.recommended ? 'pricing-card-recommended' : ''}`}
              >
                {plan.recommended && (
                  <Box className="pricing-badge">
                    Recommendation
                  </Box>
                )}
                
                <CardContent className="pricing-card-content">
                  <Typography variant="overline" className="pricing-plan-name">
                    {plan.name}
                  </Typography>
                  
                  <Typography variant="body2" className="pricing-plan-description">
                    {plan.description}
                  </Typography>

                  <Typography variant="h3" className="pricing-price">
                    ${plan.price}
                    <Typography component="span" variant="body1" className="pricing-period">
                      /Monthly
                    </Typography>
                  </Typography>

                  <List className="pricing-features">
                    {plan.features.map((feature, index) => (
                      <ListItem key={index} className="pricing-feature-item">
                        <ListItemIcon className="pricing-feature-icon">
                          <Check size={18} color="#22C55E" />
                        </ListItemIcon>
                        <ListItemText 
                          primary={feature}
                          primaryTypographyProps={{
                            className: 'pricing-feature-text'
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>

                  <Button
                    variant={plan.recommended ? 'contained' : 'outlined'}
                    fullWidth
                    className={`pricing-button ${plan.recommended ? 'pricing-button-recommended' : 'pricing-button-outlined'}`}
                    onClick={() => handleOpenDialog(plan)}
                  >
                    Choose Plan →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Box>
      
      <CheckoutDialog 
        open={openDialog} 
        onClose={handleCloseDialog}
        selectedPlan={selectedPlan}
      />
    </Box>
  );
};

export default Pricing;
