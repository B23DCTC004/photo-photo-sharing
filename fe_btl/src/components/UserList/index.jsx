import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Typography,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import "./styles.css";

function UserList() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await fetch("http://localhost:8081/api/user/list", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        const res = await response.json();
        if (!response.ok) {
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
  const handleCommentBubbleClick = (e, userId) => {
    e.preventDefault();  
    e.stopPropagation();
    navigate(`/commentsOfUser/${userId}`); 
  };
  return (
    <div className="user-list-container">
      <Typography variant="h6" className="list-title">
        Danh sách người dùng
      </Typography>
      <List component="nav">
        {users.map((item) => (
          <React.Fragment key={item._id}>
            <ListItemButton
              component={Link}
              to={`/users/${item._id}`}
              style={{ display: "flex", justifyContent: "space-between" }}
            >
              <ListItemText primary={`${item.first_name} ${item.last_name}`} />
              <Box sx={{ display: "flex", alignContent: "center", gap: 3 }}>
                {/* Bubble 1: Đếm số lượng ảnh  */}
                <span
                  style={{
                    backgroundColor: "#2e7d32",
                    color: "white",
                    padding: "2px 8px",
                    borderRadius: "12px",
                    fontSize: "12px",
                    fontWeight: "bold",
                    minWidth: "16px",
                    textAlign: "center",
                  }}
                >
                  {item.photoCount || 0}
                </span>
                {/* Bubble 2: Đếm số lượng bình luận */}
                <span
                  onClick={(e) => handleCommentBubbleClick(e, item._id)}
                  style={{
                    backgroundColor: "#d32f2f",
                    color: "white",
                    padding: "2px 8px",
                    borderRadius: "12px",
                    fontSize: "12px",
                    fontWeight: "bold",
                    minWidth: "16px",
                    textAlign: "center",
                    cursor: "pointer",
                  }}
                  title="Bấm để xem tất cả bình luận của người này"
                >
                  {item.cmtCount || 0}
                </span>
              </Box>
            </ListItemButton>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </div>
  );
}

export default UserList;
