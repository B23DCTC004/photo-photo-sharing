import React, { useState, useEffect } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button
} from "@mui/material";

import AddPhotoAlternateIcon
from "@mui/icons-material/AddPhotoAlternate";

import {
  useLocation,
  useNavigate
} from "react-router-dom";

import fetchModel from "../../lib/fetchModelData";

import "./styles.css";

function TopBar({onLogout}) {

  const location = useLocation();
  const navigate = useNavigate();

  const path = location.pathname;

  const [pageUser, setPageUser] =
    useState(null);

  const [photoFile, setPhotoFile] =
    useState(null);

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const token =
    localStorage.getItem("token");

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
                Authorization:
                  `Bearer ${token}`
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

  // CONTEXT TEXT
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

  // LOGOUT
  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  // UPLOAD PHOTO
  const handleUpload = async () => {

    if (!photoFile) {

      alert("Please choose a photo");

      return;
    }

    const formData = new FormData();

    formData.append(
      "photo",
      photoFile
    );

    try {

      const response = await fetch(
        "http://localhost:8081/api/photo/new",
        {
          method: "POST",

          headers: {
            Authorization:
              `Bearer ${token}`
          },

          body: formData
        }
      );

      const data =
        await response.json();

      if (!response.ok) {

        alert(data.error);

        return;
      }

      alert("Upload success");

      window.location.reload();

    } catch (err) {

      console.error(err);
    }
  };

  return (

    <AppBar position="static">

      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between"
        }}
      >

        {/* LEFT */}
        <Box>

          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold"
            }}
          >
            Lê Văn Nghệ
          </Typography>

        </Box>

        {/* CENTER */}
        <Box>

          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold"
            }}
          >
            {contextText}
          </Typography>

        </Box>

        {/* RIGHT */}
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

              {/* CHOOSE PHOTO */}
              <Button
                variant="contained"
                component="label"
                startIcon={
                  <AddPhotoAlternateIcon />
                }
              >

                Add Photo

                <input
                  hidden
                  type="file"

                  onChange={(e) => {

                    setPhotoFile(
                      e.target.files[0]
                    );
                  }}
                />

              </Button>

              {/* UPLOAD */}
              <Button
                color="inherit"
                variant="outlined"

                onClick={handleUpload}
              >
                Upload
              </Button>

              {/* LOGOUT */}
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