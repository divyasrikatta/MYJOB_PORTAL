import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
} from "@mui/material";
import "./JobForm.css";

const JobForm = () => {
  return (
    <Box className="job-form-page">
      <Box className="job-form-layout">
        <Box className="job-form-content">
          <Typography variant="h5" className="job-form-title">
            Post a job
          </Typography>

          <Box className="job-form-card">
            <Box className="job-form-fields">
              <TextField
                fullWidth
                label="Job Title"
                placeholder="Add job title, role, vacancies etc"
                variant="outlined"
              />

              <Box className="job-form-grid-2">
                <TextField
                  fullWidth
                  label="Tags"
                  placeholder="Job keyword, tags etc..."
                  variant="outlined"
                />
                <TextField
                  fullWidth
                  select
                  label="Job Role"
                  defaultValue=""
                  variant="outlined"
                >
                  <MenuItem value="designer">Designer</MenuItem>
                  <MenuItem value="developer">Developer</MenuItem>
                  <MenuItem value="manager">Manager</MenuItem>
                </TextField>
              </Box>

              <Typography variant="h6" className="job-form-section-title">
                Salary
              </Typography>

              <Box className="job-form-grid-3">
                <TextField
                  fullWidth
                  label="Min Salary"
                  placeholder="Minimum salary..."
                  variant="outlined"
                  InputProps={{
                    endAdornment: <Typography className="job-form-currency">USD</Typography>
                  }}
                />
                <TextField
                  fullWidth
                  label="Max Salary"
                  placeholder="Maximum salary..."
                  variant="outlined"
                  InputProps={{
                    endAdornment: <Typography className="job-form-currency">USD</Typography>
                  }}
                />
                <TextField
                  fullWidth
                  select
                  label="Salary Type"
                  defaultValue=""
                  variant="outlined"
                >
                  <MenuItem value="monthly">Monthly</MenuItem>
                  <MenuItem value="yearly">Yearly</MenuItem>
                  <MenuItem value="hourly">Hourly</MenuItem>
                </TextField>
              </Box>

              <Typography variant="h6" className="job-form-section-title">
                Advance Information
              </Typography>

              <Box className="job-form-grid-3">
                <TextField
                  fullWidth
                  select
                  label="Education"
                  defaultValue=""
                  variant="outlined"
                >
                  <MenuItem value="bachelor">Bachelor</MenuItem>
                  <MenuItem value="master">Master</MenuItem>
                </TextField>

                <TextField
                  fullWidth
                  select
                  label="Experience"
                  defaultValue=""
                  variant="outlined"
                >
                  <MenuItem value="1-2">1-2 years</MenuItem>
                  <MenuItem value="3-5">3-5 years</MenuItem>
                </TextField>

                <TextField
                  fullWidth
                  select
                  label="Job Type"
                  defaultValue=""
                  variant="outlined"
                >
                  <MenuItem value="full-time">Full Time</MenuItem>
                  <MenuItem value="part-time">Part Time</MenuItem>
                </TextField>
              </Box>

              <Box className="job-form-grid-2">
                <TextField
                  fullWidth
                  select
                  label="Vacancies"
                  defaultValue=""
                  variant="outlined"
                >
                  <MenuItem value="1">1</MenuItem>
                  <MenuItem value="2-5">2-5</MenuItem>
                  <MenuItem value="5+">5+</MenuItem>
                </TextField>

                <TextField
                  fullWidth
                  label="Expiration Date"
                  placeholder="DD/MM/YYYY"
                  variant="outlined"
                />

                <TextField
                  fullWidth
                  select
                  label="Job Level"
                  defaultValue=""
                  variant="outlined"
                >
                  <MenuItem value="entry">Entry Level</MenuItem>
                  <MenuItem value="mid">Mid Level</MenuItem>
                  <MenuItem value="senior">Senior Level</MenuItem>
                </TextField>
              </Box>

              <FormControl component="fieldset" sx={{ mt: 2 }}>
                <FormLabel component="legend" className="job-form-radio-label">
                  Apply Job on:
                </FormLabel>
                <RadioGroup defaultValue="jobpilot" row>
                  <FormControlLabel 
                    value="jobpilot" 
                    control={<Radio />} 
                    label={
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>On Jobpilot</Typography>
                        <Typography variant="caption" className="job-form-radio-description">
                          Candidate will apply job using impackt & all application will show on your dashboard.
                        </Typography>
                      </Box>
                    }
                  />
                  <FormControlLabel 
                    value="external" 
                    control={<Radio />} 
                    label={
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>External Platform</Typography>
                        <Typography variant="caption" className="job-form-radio-description">
                          Candidate apply job on your website, all application in your own website.
                        </Typography>
                      </Box>
                    }
                  />
                  <FormControlLabel 
                    value="email" 
                    control={<Radio />} 
                    label={
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>On Your Email</Typography>
                        <Typography variant="caption" className="job-form-radio-description">
                          Candidate apply job on your email address, and all application in your email.
                        </Typography>
                      </Box>
                    }
                  />
                </RadioGroup>
              </FormControl>

              <Typography variant="h6" className="job-form-section-title">
                Description & Responsibility
              </Typography>

              <TextField
                fullWidth
                label="Description"
                placeholder="Add your job description..."
                multiline
                rows={4}
                variant="outlined"
              />

              <TextField
                fullWidth
                label="Responsibilities"
                placeholder="Add your job responsibilities..."
                multiline
                rows={4}
                variant="outlined"
              />

              <Button
                variant="contained"
                className="job-form-submit"
              >
                Post Job →
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default JobForm;
