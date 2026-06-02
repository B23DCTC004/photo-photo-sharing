import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Typography,
} from "@mui/material";

import "./styles.css";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await fetch(
          "http://localhost:8081/api/user/list",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          },
        );
        const res = await response.json();
        if(!response.ok){
          console.log(res.message);
          return;
        }
        setUsers(res);
      } catch (error) {
        console.error("Không thể lấy danh sách người dùng:", error);
      }
    };

    getUsers();
  }, []);

  return (
    <div className="user-list-container">
      <Typography variant="h6" className="list-title">
        Danh sách người dùng
      </Typography>
      <List component="nav">
        {users.map((item) => (
          <React.Fragment key={item._id}>
            <ListItemButton component={Link} to={`/users/${item._id}`}>
              <ListItemText primary={`${item.first_name} ${item.last_name}`} />
            </ListItemButton>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </div>
  );
}

export default UserList;
