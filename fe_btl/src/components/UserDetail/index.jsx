import React, { useState, useEffect } from "react";
import { Typography, Button, Box } from "@mui/material";
import { useParams, Link } from "react-router-dom";

import Profile from "../Profile";
function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const [edit, setEdit] = useState(true);
  useEffect(() => {
    const getUserDetail = async () => {
      try {
        const response = await fetch(
          `http://localhost:8081/api/user/${userId}`,
        {
          headers : {
            Authorization : `Bearer ${localStorage.getItem("token")}`
          }
        }
        );
        const res = await response.json();
        if(!response.ok){
          console.log(res.message);
          return;
        }
        setUser(res);
        setEdit(true);
      } catch (error) {
        console.error("Lỗi khi lấy chi tiết người dùng:", error);
      }
    };
    getUserDetail();
  }, [userId]);

  if (!user) {
    return (
      <Typography variant="body1">Đang tải dữ liệu người dùng...</Typography>
    );
  }

  return (
    <div>
      {edit ? (
        <div className="user-detail-container">
          <Typography variant="h4">
            {user.first_name} {user.last_name}
          </Typography>

          <Typography variant="subtitle1" style={{ marginTop: "10px" }}>
            <strong>Nghề nghiệp:</strong> {user.occupation}
          </Typography>

          <Typography variant="subtitle1">
            <strong>Địa điểm:</strong> {user.location}
          </Typography>

          <Typography
            variant="body1"
            style={{ marginTop: "20px", fontStyle: "italic" }}
          >
            {user.description}
          </Typography>
          <Box sx={{ gap: 5, display: "flex" }}>
            <Button
              variant="contained"
              component={Link}
              to={`/photos/${userId}`}
              style={{ marginTop: "20px" }}
            >
              Xem ảnh của {user.first_name}
            </Button>
            {currentUser._id === userId && (
              <Button variant="outlined" style={{ marginTop: "20px" }} onClick={()=> setEdit(false)}>
                Edit profile
              </Button>
            )}
          </Box>
        </div>
      ) : (
        <Profile  isedit={setEdit} data={user} />
      )}
    </div>
  );
}

export default UserDetail;
