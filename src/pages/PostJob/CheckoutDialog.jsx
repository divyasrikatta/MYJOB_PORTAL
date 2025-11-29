import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Tabs,
  Tab,
  Box,
  Radio,
  RadioGroup,
  FormControlLabel,
  TextField,
  Button,
  Typography,
  InputAdornment
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import './CheckoutDialog.css';

const CheckoutDialog = ({ open, onClose, selectedPlan }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('new');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvc, setCvc] = useState('');

  const handleTabChange = (_event, newValue) => {
    setActiveTab(newValue);
  };

  const handlePaymentMethodChange = (event) => {
    setPaymentMethod(event.target.value);
  };

  const handleChoosePlan = () => {
    console.log('Plan chosen', {
      paymentMethod,
      cardName,
      cardNumber,
      expiryDate,
      cvc
    });
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      className="checkout-dialog"
      PaperProps={{
        sx: {
          borderRadius: '12px',
          maxWidth: '1000px',
        }
      }}
    >
      <DialogTitle className="checkout-dialog-title">
        <span>Checkout</span>
        <IconButton onClick={onClose} className="checkout-close-btn">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent className="checkout-dialog-content">
        <div className="checkout-container">
          <div className="checkout-left">
            <Typography variant="h6" className="checkout-section-title">
              Payment System
            </Typography>
            
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              className="checkout-tabs"
            >
              <Tab 
                icon={<CreditCardIcon />} 
                label="Debit/Credit Card" 
                iconPosition="start"
                className="checkout-tab"
              />
              <Tab 
                label="Paypal" 
                className="checkout-tab"
              />
            </Tabs>

            <Box className="checkout-payment-content">
              {activeTab === 0 && (
                <div className="checkout-payment-form">
                  <RadioGroup
                    value={paymentMethod}
                    onChange={handlePaymentMethodChange}
                    className="checkout-radio-group"
                  >
                    <div className="checkout-saved-card">
                      <FormControlLabel
                        value="saved"
                        control={<Radio />}
                        label={
                          <div className="saved-card-info">
                            <div className="saved-card-header">
                              <img 
                                src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" 
                                alt="Mastercard" 
                                className="card-logo"
                              />
                              <div className="saved-card-details">
                                <Typography variant="caption" className="card-label">
                                  Card Number
                                </Typography>
                                <Typography variant="body2" className="card-number">
                                  5847 **** **** ****
                                </Typography>
                              </div>
                              <div className="saved-card-details">
                                <Typography variant="caption" className="card-label">
                                  Name on Card
                                </Typography>
                                <Typography variant="body2" className="card-holder">
                                  Esther Howard
                                </Typography>
                              </div>
                            </div>
                          </div>
                        }
                      />
                    </div>

                    <div className="checkout-new-card">
                      <FormControlLabel
                        value="new"
                        control={<Radio />}
                        label="New payment card"
                        className="new-card-radio"
                      />
                    </div>
                  </RadioGroup>

                  {paymentMethod === 'new' && (
                    <div className="checkout-card-inputs">
                      <TextField
                        fullWidth
                        label="Name on Card"
                        placeholder="Name"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="checkout-input"
                      />

                      <div className="checkout-card-row">
                        <TextField
                          fullWidth
                          label="Credit Card"
                          placeholder="Card number"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="checkout-input checkout-card-number"
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <CreditCardIcon />
                              </InputAdornment>
                            ),
                          }}
                        />
                        <TextField
                          label="Expiry"
                          placeholder="MM/YY"
                          value={expiryDate}
                          onChange={(e) => setExpiryDate(e.target.value)}
                          className="checkout-input checkout-expiry"
                        />
                        <TextField
                          label="CVC"
                          placeholder="CVC"
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value)}
                          className="checkout-input checkout-cvc"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 1 && (
                <div className="checkout-paypal-content">
                  <Typography>PayPal payment integration coming soon</Typography>
                </div>
              )}
            </Box>
          </div>

          <div className="checkout-right">
            <Typography variant="h6" className="checkout-section-title">
              Summary
            </Typography>
            
            <div className="checkout-summary">
              <div className="summary-row">
                <Typography className="summary-label">
                  Pricing Plans: <span className="summary-plan">{selectedPlan?.name || 'Premium'}</span>
                </Typography>
                <Typography className="summary-price">${selectedPlan?.price || 59}.00</Typography>
              </div>
              
              <div className="summary-total">
                <Typography className="summary-total-label">Total:</Typography>
                <Typography className="summary-total-amount">${selectedPlan?.price || 59} USD</Typography>
              </div>

              <Button
                fullWidth
                variant="contained"
                className="checkout-choose-btn"
                onClick={handleChoosePlan}
              >
                Choose Plan →
              </Button>

              <Typography variant="caption" className="checkout-expiry-note">
                This package will expire after one month.
              </Typography>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CheckoutDialog;
