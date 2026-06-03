import React, { useState, useEffect } from "react";
import {
  Typography,
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  Divider,
  TextField,
  Button,
  Box,
  IconButton,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { useParams, Link, useLocation, useNavigate } from "react-router-dom";

import { useAdvancedFeatures } from "../../context/AdvancedFeaturesContext";

import "./styles.css";

function UserPhotos() {
  const { userId, photoId } = useParams();
  const { hash } = useLocation();
  const navigate = useNavigate();

  const { advancedFeatures } = useAdvancedFeatures();

  const [photos, setPhotos] = useState([]);
  const [commentInputs, setCommentInputs] = useState({});
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editText, setEditText] = useState("");

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const loadPhotos = async () => {
    try {
      const response = await fetch(
        `http://localhost:8081/api/photo/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
      const res = await response.json();
      if (!response.ok) {
        console.log(res.message);
        return;
      }
      setPhotos(res);
    } catch (error) {
      console.error("Lỗi khi lấy ảnh:", error);
    }
  };

  useEffect(() => {
    loadPhotos();
  }, [userId]);

  useEffect(() => {
    if (hash && photos.length > 0 && !advancedFeatures) {
      const elementId = hash.replace("#", "");
      const element = document.getElementById(elementId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 150);
      }
    }
  }, [hash, photos, advancedFeatures]);

  useEffect(() => {
    if (advancedFeatures && photos.length > 0 && !photoId) {
      navigate(`/photos/${userId}/${photos[0]._id}`, { replace: true });
    }
  }, [advancedFeatures, photos, photoId, userId, navigate]);

  const handleAddComment = async (photoIdArg) => {
    try {
      const text = commentInputs[photoIdArg];
      if (!text || text.trim() === "") {
        return;
      }
      const res = await fetch(`http://localhost:8081/api/comment/${photoIdArg}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          comment: text,
        }),
      });
      if (!res.ok) {
        throw new Error("Add comment failed");
      }
      await loadPhotos();
      setCommentInputs({
        ...commentInputs,
        [photoIdArg]: "",
      });
    } catch (err) {
      console.log(err);
    }
  };

  const handleDeleteComment = async (photoIdArg, commentId) => {
    try {
      const res = await fetch(
        `http://localhost:8081/api/comment/${photoIdArg}/${commentId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
      if (!res.ok) {
        throw new Error("Delete comment failed");
      }
      await loadPhotos();
    } catch (err) {
      console.log(err);
    }
  };

  const handleEditComment = async (photoIdArg, commentId) => {
    try {
      const res = await fetch(
        `http://localhost:8081/api/comment/${photoIdArg}/${commentId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            comment: editText,
          }),
        },
      );
      if (!res.ok) {
        throw new Error("Edit comment failed");
      }
      setEditingCommentId(null);
      setEditText("");
      await loadPhotos();
    } catch (err) {
      console.log(err);
    }
  };

  const currentPhotoIndex = photos.findIndex((p) => p._id === photoId);
  const currentPhoto = currentPhotoIndex >= 0 ? photos[currentPhotoIndex] : null;
  const isFirst = currentPhotoIndex <= 0;
  const isLast = currentPhotoIndex >= photos.length - 1;

  const goToPhoto = (direction) => {
    const newIndex = currentPhotoIndex + direction;
    if (newIndex >= 0 && newIndex < photos.length) {
      navigate(`/photos/${userId}/${photos[newIndex]._id}`);
    }
  };

  const renderPhotoCard = (photo) => (
    <Card
      id={`photo_${photo._id}`}
      key={photo._id}
      style={{
        marginBottom: "20px",
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <CardHeader
          title={`Ngày đăng: ${new Date(
            photo.date_time,
          ).toLocaleString()}`}
        />
      </Box>

      <CardMedia
        component="img"
        height="auto"
        image={require(`../../images/${photo.file_name}`)}
        alt={photo.file_name}
        style={{
          width: "100%",
          maxHeight: "550px",
          objectFit: "contain",
          backgroundColor: "#f9f9f9",
        }}
      />

      <CardContent>
        <Typography variant="h6">Bình luận:</Typography>

        <Divider
          style={{
            margin: "10px 0",
          }}
        />

        {photo.comments && photo.comments.length > 0 ? (
          photo.comments.map((c) => (
            <div
              key={c._id}
              style={{
                marginBottom: "15px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <Typography variant="body2">
                  <Link
                    to={`/users/${c.user_id?._id}`}
                    style={{
                      textDecoration: "none",
                      fontWeight: "bold",
                      color: "#1976d2",
                    }}
                  >
                    <strong>
                      {c.user_id?.first_name} {c.user_id?.last_name}:{" "}
                    </strong>
                  </Link>

                  {editingCommentId === c._id ? "" : c.comment}
                </Typography>

                {editingCommentId === c._id && (
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      marginTop: "10px",
                    }}
                  >
                    <TextField
                      size="small"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                    />

                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => handleEditComment(photo._id, c._id)}
                    >
                      Lưu
                    </Button>

                    <Button
                      variant="outlined"
                      color="inherit"
                      size="small"
                      onClick={() => {
                        setEditingCommentId(null);
                        setEditText("");
                      }}
                    >
                      Bỏ
                    </Button>
                  </div>
                )}

                <Typography variant="caption" color="textSecondary">
                  {new Date(c.date_time).toLocaleString()}
                </Typography>
              </div>

              {currentUser?._id === c.user_id?._id && (
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                  }}
                >
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => {
                      setEditingCommentId(c._id);
                      setEditText(c.comment);
                    }}
                  >
                    Sửa
                  </Button>

                  <Button
                    color="error"
                    variant="outlined"
                    size="small"
                    onClick={() => handleDeleteComment(photo._id, c._id)}
                  >
                    Xóa
                  </Button>
                </div>
              )}
            </div>
          ))
        ) : (
          <Typography variant="body2" color="textSecondary">
            Chưa có bình luận nào.
          </Typography>
        )}

        <Divider
          style={{
            margin: "15px 0",
          }}
        />

        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Nhập bình luận..."
            value={commentInputs[photo._id] || ""}
            onChange={(e) =>
              setCommentInputs({
                ...commentInputs,
                [photo._id]: e.target.value,
              })
            }
          />

          <Button
            variant="contained"
            onClick={() => handleAddComment(photo._id)}
          >
            Gửi
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  if (!photos || photos.length === 0) {
    return (
      <Typography variant="h6">Người dùng này chưa có ảnh nào!</Typography>
    );
  }

  if (advancedFeatures) {
    if (!currentPhoto) {
      return (
        <Typography variant="h6">Không tìm thấy ảnh.</Typography>
      );
    }

    return (
      <div className="user-photos-container">
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
          <IconButton
            onClick={() => goToPhoto(-1)}
            disabled={isFirst}
            color="primary"
            size="large"
            aria-label="Previous photo"
          >
            <ArrowBackIcon fontSize="inherit" />
          </IconButton>

          <Typography variant="body2" color="textSecondary">
            Ảnh {currentPhotoIndex + 1} / {photos.length}
          </Typography>

          <IconButton
            onClick={() => goToPhoto(1)}
            disabled={isLast}
            color="primary"
            size="large"
            aria-label="Next photo"
          >
            <ArrowForwardIcon fontSize="inherit" />
          </IconButton>
        </Box>

        {renderPhotoCard(currentPhoto)}
      </div>
    );
  }

  return (
    <div className="user-photos-container">
      {photos.map((photo) => renderPhotoCard(photo))}
    </div>
  );
}

export default UserPhotos;
