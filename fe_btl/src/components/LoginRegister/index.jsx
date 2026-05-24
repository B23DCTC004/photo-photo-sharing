import React, { useState } from "react";

import {
  Box,
  Button,
  TextField,
  Typography
} from "@mui/material";

import { useNavigate } from "react-router-dom";

function LoginRegister() {

  const navigate = useNavigate();

  // đổi giữa login/register
  const [isRegister, setIsRegister] =
    useState(false);

  // LOGIN
  const [loginName, setLoginName] =
    useState("");

  const [password, setPassword] =
    useState("");

  // REGISTER
  const [registerData, setRegisterData] =
    useState({
      first_name: "",
      last_name: "",
      login_name: "",
      password: "",
      confirmPassword: "",
      location: "",
      description: "",
      occupation: ""
    });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // LOGIN
  const handleLogin = async () => {

    setError("");
    setSuccess("");

    try {

      const response = await fetch(
        "http://localhost:8081/api/auth/admin/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            login_name: loginName,
            password: password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error);
        return;
      }

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "currentUser",
        JSON.stringify(data)
      );

      navigate(`/users/${data._id}`);

      window.location.reload();

    } catch (err) {

      setError("Login failed");

    }
  };

  // REGISTER
  const handleRegister = async () => {

    setError("");
    setSuccess("");

    if (
      registerData.password !==
      registerData.confirmPassword
    ) {
      setError("Passwords do not match");
      return;
    }

    try {

      const response = await fetch(
        "http://localhost:8081/api/register/user",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            login_name:
              registerData.login_name,

            password:
              registerData.password,

            first_name:
              registerData.first_name,

            last_name:
              registerData.last_name,

            location:
              registerData.location,

            description:
              registerData.description,

            occupation:
              registerData.occupation
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error);
        return;
      }

      setSuccess("Register success");

      setRegisterData({
        first_name: "",
        last_name: "",
        login_name: "",
        password: "",
        confirmPassword: "",
        location: "",
        description: "",
        occupation: ""
      });

      setIsRegister(false);

    } catch (err) {

      setError("Register failed");

    }
  };

  return (

    <Box
      sx={{
        width: "400px",
        margin: "auto",
        mt: 5,

        display: "flex",
        flexDirection: "column",
        gap: 2
      }}
    >

      {/* LOGIN */}
      {!isRegister && (
        <>

          <Typography variant="h4">
            Login
          </Typography>

          <TextField
            label="Login Name"

            value={loginName}

            onChange={(e) =>
              setLoginName(e.target.value)
            }
          />

          <TextField
            type="password"

            label="Password"

            value={password}

            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          {error && (
            <Typography color="error">
              {error}
            </Typography>
          )}

          {success && (
            <Typography color="success.main">
              {success}
            </Typography>
          )}

          <Button
            variant="contained"

            onClick={handleLogin}
          >
            Login
          </Button>

          <Typography>
            Don't have an account?
          </Typography>

          <Button
            onClick={() =>
              setIsRegister(true)
            }
          >
            Register
          </Button>

        </>
      )}

      {/* REGISTER */}
      {isRegister && (
        <>

          <Typography variant="h4">
            Register
          </Typography>

          <TextField
            label="First Name"

            value={registerData.first_name}

            onChange={(e) =>
              setRegisterData({
                ...registerData,
                first_name: e.target.value
              })
            }
          />

          <TextField
            label="Last Name"

            value={registerData.last_name}

            onChange={(e) =>
              setRegisterData({
                ...registerData,
                last_name: e.target.value
              })
            }
          />

          <TextField
            label="Login Name"

            value={registerData.login_name}

            onChange={(e) =>
              setRegisterData({
                ...registerData,
                login_name: e.target.value
              })
            }
          />

          <TextField
            type="password"

            label="Password"

            value={registerData.password}

            onChange={(e) =>
              setRegisterData({
                ...registerData,
                password: e.target.value
              })
            }
          />

          <TextField
            type="password"

            label="Confirm Password"

            value={registerData.confirmPassword}

            onChange={(e) =>
              setRegisterData({
                ...registerData,
                confirmPassword: e.target.value
              })
            }
          />

          <TextField
            label="Location"

            value={registerData.location}

            onChange={(e) =>
              setRegisterData({
                ...registerData,
                location: e.target.value
              })
            }
          />

          <TextField
            label="Occupation"

            value={registerData.occupation}

            onChange={(e) =>
              setRegisterData({
                ...registerData,
                occupation: e.target.value
              })
            }
          />

          <TextField
            label="Description"

            value={registerData.description}

            onChange={(e) =>
              setRegisterData({
                ...registerData,
                description: e.target.value
              })
            }
          />

          {error && (
            <Typography color="error">
              {error}
            </Typography>
          )}

          {success && (
            <Typography color="success.main">
              {success}
            </Typography>
          )}

          <Button
            variant="contained"

            onClick={handleRegister}
          >
            Register Me
          </Button>

          <Typography>
            Already have an account?
          </Typography>

          <Button
            onClick={() =>
              setIsRegister(false)
            }
          >
            Login
          </Button>

        </>
      )}

    </Box>
  );
}

export default LoginRegister;