import "./App.css";

import React, { useState } from "react";

import {
  Grid,
  Paper
} from "@mui/material";

import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate
} from "react-router-dom";

import { AdvancedFeaturesProvider } from "./context/AdvancedFeaturesContext";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister";
import CommentsofUser from "./components/CommentsofUser"
const App = () => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem(
      "currentUser"
    );
    setToken(null);
  };
  return (
    <AdvancedFeaturesProvider>
    <Router>

      <Grid container spacing={2}>

        {/* TopBar */}
        <Grid item xs={12}>
          <TopBar onLogout={handleLogout}/>
        </Grid>

        <div className="main-topbar-buffer" />

        {/* Nếu login mới hiện sidebar */}
        {token && (
          <Grid item sm={3}>
            <Paper className="main-grid-item">
              <UserList />
            </Paper>
          </Grid>
        )}

        {/* Main Content */}
        <Grid item sm={token ? 9 : 12}>

          <Paper className="main-grid-item">

            <Routes>

              {/* Login */}
              <Route
                path="/login"
                element={<LoginRegister />}
              />

              {/* User Detail */}
              <Route
                path="/users/:userId"
                element={
                  token
                    ? <UserDetail />
                    : <Navigate to="/login" />
                }
              />

              {/* User Photos */}
              <Route
                path="/photos/:userId"
                element={
                  token
                    ? <UserPhotos />
                    : <Navigate to="/login" />
                }
              />

              {/* User Photos - Single Photo (Advanced Features) */}
              <Route
                path="/photos/:userId/:photoId"
                element={
                  token
                    ? <UserPhotos />
                    : <Navigate to="/login" />
                }
              />

              {/* Default */}
              <Route
                path="*"
                element={
                  token
                    ? <Navigate to="/users" />
                    : <Navigate to="/login" />
                }
              />
              <Route
                path="/commentsOfUser/:userId"
                element={
                  token
                    ? <CommentsofUser />
                    : <Navigate to="/login" />
                }
              />
            </Routes>

          </Paper>

        </Grid>

      </Grid>

    </Router>
    </AdvancedFeaturesProvider>
  );
};

export default App;