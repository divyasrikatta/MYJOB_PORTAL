import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout";
import EmployeeLayout from "./components/layout/EmployeeLayout";
import Dashboard1 from "./pages/Dashboard1";
import AppliedJobs from "./pages/AppliedJobs";
import FavoriteJobs from "./pages/FavoriteJobs";
import JobAlerts from "./pages/JobAlerts";
import JobAlerts1 from "./pages/JobAlerts1";
import Settings from "./pages/Settings";
import Home from "./pages/Home";
import FindJob from "./pages/FindJob";
import EmployeeOverview from "./pages/EmployeeOverview";
import EmployeeHome from "./pages/EmployeeHome";
import EmployeeMyJobs from "./pages/EmployeeMyJobs";
import EmployeeApplications from "./pages/EmployeeApplications";
import EmployeeSupport from "./pages/EmployeeSupport";
import Pricing from "./pages/PostJob/Pricing";
import JobForm from "./pages/PostJob/JobForm";
import Support from "./pages/Support";
import MyJobIndex from "./components/myjob/Index";
import CompanyInfo from "./components/myjob/CompanyInfo";
import FoundingInfo from "./components/myjob/FoundingInfo";
import SocialMedia from "./components/myjob/SocialMedia";
import Contact from "./components/myjob/Contact";
import SetupComplete from "./components/myjob/SetupComplete";
import Dashboard from "./pages/Dashboard1";

function DashboardLayoutWrapper() {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}

function EmployeeLayoutWrapper() {
  return (
    <EmployeeLayout>
      <Outlet />
    </EmployeeLayout>
  );
}

const theme = createTheme({
  palette: {
    primary: {
      main: "#1366D9",
      dark: "#0D4FB3",
    },
    secondary: {
      main: "#F3F4F6",
    },
    error: {
      main: "#EF4444",
    },
    success: {
      main: "#10B981",
    },
    warning: {
      main: "#F59E0B",
    },
    info: {
      main: "#3B82F6",
    },
    background: {
      default: "#F9FAFB",
      paper: "#FFFFFF",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
        },
      },
    },
  },
});

const App = () => (
  <BrowserRouter>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<Navigate to="/overview" replace />} />
        <Route element={<DashboardLayoutWrapper />}>
          <Route path="/home" element={<Home />} />
          <Route path="/find-job" element={<FindJob />} />
          <Route path="/overview" element={<Dashboard1 />} />
          <Route path="/dashboard" element={<Dashboard1 />} />
          <Route path="/applied-jobs" element={<AppliedJobs />} />
          <Route path="/favorite-jobs" element={<FavoriteJobs />} />
          <Route path="/job-alerts" element={<JobAlerts />} />
          <Route path="/topnav-job-alerts" element={<JobAlerts1 />} />
          <Route path="/support" element={<Support />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route element={<EmployeeLayoutWrapper />}>
          <Route path="/find-employers"element={<Navigate to="/find-employers/dashboard/overview" replace />}
          />
          <Route path="/find-employers/dashboard/overview" element={<EmployeeOverview />}/>
          <Route path="/find-employers/home" element={<EmployeeHome />} />
          <Route path="/find-employers/my-job" element={<EmployeeMyJobs/>} />
          <Route path="/find-employers/applications" element={<EmployeeApplications />}/>
          <Route path="/find-employers/supports" element={<EmployeeSupport />}/>
          <Route path="/find-employers/post-job" element={<Pricing />} />
          <Route path="/find-employers/post-job/form" element={<JobForm />} />
        </Route>
        <Route path="/myjob" element={<MyJobIndex />} />
        <Route path="/setup/company-info" element={<CompanyInfo />} />
        <Route path="/setup/founding-info" element={<FoundingInfo />} />
        <Route path="/setup/social-media" element={<SocialMedia />} />
        <Route path="/setup/contact" element={<Contact />} />
        <Route path="/setup/complete" element={<SetupComplete />} />
        <Route path="*" element={<Navigate to="/find-employers" replace />} />
      </Routes>
    </ThemeProvider>
  </BrowserRouter>
);

export default App;
