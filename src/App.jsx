import {
  Box,
  Button,
  Typography,
  ThemeProvider as MuiThemeProvider,
  AppBar,
  Toolbar,
  IconButton,
} from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "react-oauth2-code-pkce";
import { useDispatch } from "react-redux";
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router";
import { setCredentials } from "./store/authSlice";
import { useThemeContext } from "./theme/ThemeContext";
import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import ActivityDetail from "./components/ActivityDetail";
import LoginPage from "./components/LoginPage";

const ActvitiesPage = () => {
  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: "auto" }}>
      <ActivityForm onActivityAdded={() => window.location.reload()} />
      <ActivityList />
    </Box>
  );
};

function App() {
  const { token, tokenData, logIn, logOut, isAuthenticated } =
    useContext(AuthContext);
  const dispatch = useDispatch();
  const [authReady, setAuthReady] = useState(false);
  const { theme, isDark, toggleTheme } = useThemeContext();

  useEffect(() => {
    if (token) {
      dispatch(setCredentials({ token, user: tokenData }));
      setAuthReady(true);
    }
  }, [token, tokenData, dispatch]);

  return (
    <MuiThemeProvider theme={theme}>
      <Router>
        {!token ? (
          <LoginPage logIn={logIn} />
        ) : (
          <Box>
            <AppBar position="static">
              <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                  Fitness Tracker
                </Typography>
                <IconButton
                  onClick={toggleTheme}
                  color="inherit"
                  aria-label="toggle theme"
                  title={
                    isDark ? "Switch to light mode" : "Switch to dark mode"
                  }
                >
                  {isDark ? <Brightness7Icon /> : <Brightness4Icon />}
                </IconButton>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={logOut}
                  sx={{ ml: 1 }}
                >
                  Logout
                </Button>
              </Toolbar>
            </AppBar>

            <Box sx={{ p: 2 }}>
              <Routes>
                <Route path="/activities" element={<ActvitiesPage />} />
                <Route path="/activities/:id" element={<ActivityDetail />} />

                <Route
                  path="/"
                  element={
                    token ? (
                      <Navigate to="/activities" replace />
                    ) : (
                      <div>Welcome! Please Login.</div>
                    )
                  }
                />
              </Routes>
            </Box>
          </Box>
        )}
      </Router>
    </MuiThemeProvider>
  );
}

export default App;
