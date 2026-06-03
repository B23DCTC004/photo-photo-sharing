import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Typography, Card, CardContent, Grid, Box, CardMedia } from "@mui/material";

function UserComments() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [commentsData, setCommentsData] = useState([]);
  const [userRealName, setUserRealName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserComments = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8081/api/user/commentsOfUser/${userId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        const res = await response.json();
        if (response.ok) {
          setUserRealName(res.userRealName);
          setCommentsData(res.comments);
        } else {
          console.error(res.message);
        }
      } catch (error) {
        console.error("Lỗi khi lấy danh sách comment của user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserComments();
  }, [userId]);

  const handleGoToPhoto = (photoOwnerId, photoId) => {
    navigate(`/photos/${photoOwnerId}#photo_${photoId}`);
  };

  if (loading) return <Typography style={{ padding: "20px" }}>Đang tải danh sách bình luận...</Typography>;

  if (commentsData.length === 0) {
    return (
      <Typography variant="h6" style={{ padding: "20px" }}>
        {userRealName || "Người dùng"} chưa viết bình luận nào.
      </Typography>
    );
  }

  return (
    <Box style={{ padding: "20px" }}>
      <Typography variant="h5" gutterBottom style={{ fontWeight: "bold", marginBottom: "20px" }}>
        Bình luận được viết bởi {userRealName}
      </Typography>

      <Grid container spacing={2}>
        {commentsData.map((item) => (
          <Grid item xs={12} key={item.commentId}>
            <Card
              variant="outlined"
              style={{ cursor: "pointer", display: "flex", padding: "12px", alignItems: "center" }}
              onClick={() => handleGoToPhoto(item.photoOwnerId, item.photoId)}
            >
              {item.photoFileName && (
                <CardMedia
                  component="img"
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    marginRight: "20px",
                    borderRadius: "6px",
                    border: "1px solid #ccc"
                  }}
                  image={require(`../../images/${item.photoFileName}`)}
                  alt={item.photoFileName}
                />
              )}

              <CardContent style={{ padding: 0 }}>
                <Typography variant="body1" style={{ fontStyle: "italic", color: "#333" }}>
                  "{item.commentText}"
                </Typography>
                <Typography variant="caption" color="textSecondary" style={{ display: "block", marginTop: "6px" }}>
                  Ngày đăng: {new Date(item.dateTime).toLocaleString()} • Bấm để xem ảnh gốc
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default UserComments;