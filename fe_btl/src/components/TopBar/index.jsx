import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button
} from "@mui/material";

import { useLocation, useNavigate } from "react-router-dom";

import fetchModel from "../../lib/fetchModelData";

import "./styles.css";

function TopBar() {

  const location = useLocation();
  const navigate = useNavigate();

  const path = location.pathname;

  const [pageUser, setPageUser] = useState(null);

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const token = localStorage.getItem("token");

  const userId = path.split("/")[2];

  let contextText = "";

  useEffect(() => {

    const fetchUser = async () => {

      if (
        (path.includes("/users/") ||
        path.includes("/photos/")) &&
        userId
      ) {

        try {

          const response = await fetchModel(
            `http://localhost:8081/api/user/${userId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

          setPageUser(response.data);

        } catch (error) {
          console.error(error);
        }
      }
    };

    fetchUser();

  }, [userId, path, token]);

  if (path.includes("/users/")) {

    if (pageUser) {
      contextText =
        `Chi tiết của ${pageUser.first_name} ${pageUser.last_name}`;
    }

  } else if (path.includes("/photos/")) {

    if (pageUser) {
      contextText =
        `Ảnh của ${pageUser.first_name} ${pageUser.last_name}`;
    }
  }

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");

    navigate("/login");
  };

  return (
    <AppBar position="static">

      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between"
        }}
      >

        {/* Left */}
        <Box>

          <Typography
            variant="h6"
            sx={{ fontWeight: "bold" }}
          >
            Lê Văn Nghệ
          </Typography>

        </Box>

        {/* Center */}
        <Box>

          <Typography
            variant="h6"
            sx={{ fontWeight: "bold" }}
          >
            {contextText}
          </Typography>

        </Box>

        {/* Right */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2
          }}
        >

          {currentUser ? (
            <>
              <Typography variant="body1">
                Hi {currentUser.first_name}
              </Typography>

              <Button
                color="inherit"
                variant="outlined"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>
          ) : (
            <Typography variant="body1">
              Please Login
            </Typography>
          )}

        </Box>

      </Toolbar>

    </AppBar>
  );
}

export default TopBar;