import React, { useState, useEffect } from "react";
import { Typography, TextField, Box, Button } from "@mui/material";

import "./styles.css";
function Profile({ isedit, data }) {
  const [input, setInput] = useState({
    first_name: " ",
    last_name: " ",
    description: " ",
    location: " ",
    occupation: " ",
  });

  useEffect(() => {
    if (data) {
      setInput({
        first_name: data.first_name || "",
        last_name: data.last_name || "",
        description: data.description || "",
        location: data.location || "",
        occupation: data.occupation || "",
      });
    }
  }, [data]);
  const handleupdate = async () => {
    try {
      const response = await fetch("http://localhost:8081/api/profile/me", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(input),
      });
      const res = await response.json();
      if (!response.ok) {
        console.error(res.error);
        return;
      }
      alert(res.message);
      const oldUser = JSON.parse(localStorage.getItem("currentUser")) || {};
      const newUser = {
        ...oldUser,
        ...input,
      };
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      window.location.reload();
      isedit(true);
    } catch (error) {
      console.error("updateProfle failed", error.message);
    }
  };
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <TextField
        label="first_name"
        value={input.first_name}
        onChange={(e) => setInput({ ...input, first_name: e.target.value })}
      />
      <TextField
        label="last_name"
        value={input.last_name}
        onChange={(e) => setInput({ ...input, last_name: e.target.value })}
      />
      <TextField
        label="location"
        value={input.location}
        onChange={(e) => setInput({ ...input, location: e.target.value })}
      />
      <TextField
        label="description"
        value={input.description}
        onChange={(e) => setInput({ ...input, description: e.target.value })}
      />
      <TextField
        label="occupation"
        value={input.occupation}
        onChange={(e) => setInput({ ...input, occupation: e.target.value })}
      />
      <Box sx={{ display: "flex", gap: 3 }}>
        <Button variant="contained" onClick={handleupdate}>
          Save
        </Button>
        <Button variant="outlined" onClick={() => isedit(true)}>
          Cannel
        </Button>
      </Box>
    </Box>
  );
}
export default Profile;
