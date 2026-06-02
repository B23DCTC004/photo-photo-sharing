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
} from "@mui/material";

import { useParams, Link } from "react-router-dom";


import "./styles.css";

function UserPhotos() {
  const { userId } = useParams();

  const [photos, setPhotos] = useState([]);

  const [commentInputs, setCommentInputs] =
    useState({});

  const [editingCommentId, setEditingCommentId] =
    useState(null);

  const [editText, setEditText] = useState("");

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );



  // loadphoto
  const loadPhotos = async () => {
    try {
      const response = await fetch(
        `http://localhost:8081/api/photo/${userId}`,{
          headers :{
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );
      const res = await response.json();
      if(!response.ok){
        console.log(res.message);
        return;
      }
      setPhotos(res);

    } catch (error) {
      console.error(
        "Lỗi khi lấy ảnh:",
        error
      );
    }
  };



  useEffect(() => {
    loadPhotos();
  }, [userId]);



//  addcmt
  const handleAddComment = async (
    photoId
  ) => {
    try {
      const text =
        commentInputs[photoId];

      if (!text || text.trim() === "") {
        return;
      }

      const res = await fetch(
        `http://localhost:8081/api/comment/${photoId}`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",

            Authorization: `Bearer ${localStorage.getItem(
              "token"
            )}`,
          },

          body: JSON.stringify({
            comment: text,
          }),
        }
      );

      if (!res.ok) {
        throw new Error(
          "Add comment failed"
        );
      }

      await loadPhotos();

      setCommentInputs({
        ...commentInputs,
        [photoId]: "",
      });

    } catch (err) {
      console.log(err);
    }
  };



  // xóa cmt
  const handleDeleteComment = async (
    photoId,
    commentId
  ) => {
    try {
      const res = await fetch(
        `http://localhost:8081/api/comment/${photoId}/${commentId}`,
        {
          method: "DELETE",

          headers: {
            Authorization: `Bearer ${localStorage.getItem(
              "token"
            )}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error(
          "Delete comment failed"
        );
      }

      await loadPhotos();

    } catch (err) {
      console.log(err);
    }
  };



  // sửa cmt
  const handleEditComment = async (
    photoId,
    commentId
  ) => {
    try {
      const res = await fetch(
        `http://localhost:8081/api/comment/${photoId}/${commentId}`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",

            Authorization: `Bearer ${localStorage.getItem(
              "token"
            )}`,
          },

          body: JSON.stringify({
            comment: editText,
          }),
        }
      );

      if (!res.ok) {
        throw new Error(
          "Edit comment failed"
        );
      }

      setEditingCommentId(null);

      setEditText("");

      await loadPhotos();

    } catch (err) {
      console.log(err);
    }
  };


  if (!photos || photos.length === 0) {
    return (
      <Typography variant="h6">
        Người dùng này chưa có ảnh nào!
      </Typography>
    );
  }

  return (
    <div className="user-photos-container">

      {photos.map((photo) => (

        <Card
          key={photo?._id}
          style={{
            marginBottom: "20px",
          }}
        >
          <Box sx={{display: "flex", justifyContent: "space-between"}}>
          <CardHeader
            title={`Ngày đăng: ${new Date(
              photo?.date_time
            ).toLocaleString()}`}
            subheader={`Ngày đăng: ${new Date(
              photo?.date_time
            ).toLocaleString()}`}
            
          />
          {/* <Button variant="outlined" sx={{m : 2}}>
            Sửa
          </Button> */}
          </Box>
          {/* IMAGE */}
          <CardMedia
            component="img"
            height="auto"
            image={require(`../../images/${photo?.file_name}`)}
            alt={photo?.file_name}
          />

          <CardContent>

            <Typography variant="h6">
              Bình luận:
            </Typography>

            <Divider
              style={{
                margin: "10px 0",
              }}
            />

            {/* COMMENTS */}
            {photo?.comments &&
            photo?.comments.length > 0 ? (

              photo?.comments.map((c) => (

                <div
                  key={c?._id}
                  style={{
                    marginBottom: "15px",

                    display: "flex",

                    justifyContent:
                      "space-between",

                    alignItems: "center",
                  }}
                >
                  {/* LEFT */}
                  <div>

                    <Typography variant="body2">

                      <Link
                        to={`/users/${c?.user_id?._id}`}
                        style={{ textDecoration: 'none', fontWeight: 'bold', color: '#1976d2' }}
                      >
                        <strong>
                          {c?.user_id?.first_name}{" "}
                          {c?.user_id?.last_name}:{" "}
                        </strong>
                      </Link>

                      {editingCommentId ===
                      c?._id ? (

                        ""
                      ) : (
                        c?.comment
                      )}

                    </Typography>

                    {/* EDIT BOX */}
                    {editingCommentId ===
                      c?._id && (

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
                          onChange={(e) =>
                            setEditText(
                              e.target.value
                            )
                          }
                        />

                       <Button
                          variant="contained"
                          size="small"
                          onClick={() =>
                            handleEditComment(
                              photo?._id,
                              c?._id
                            )
                          }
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



                    <Typography
                      variant="caption"
                      color="textSecondary"
                    >
                      {new Date(
                        c?.date_time
                      ).toLocaleString()}
                    </Typography>

                  </div>

 

                  {/* RIGHT */}
                  {currentUser?._id ===
                    c?.user_id?._id && (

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
                          setEditingCommentId(
                            c?._id
                          );

                          setEditText(
                            c?.comment
                          );
                        }}
                      >
                        Sửa
                      </Button>



                      <Button
                        color="error"
                        variant="outlined"
                        size="small"
                        onClick={() =>
                          handleDeleteComment(
                            photo?._id,
                            c?._id
                          )
                        }
                      >
                        Xóa
                      </Button>

                    </div>
                  )}

                </div>
              ))

            ) : (

              <Typography
                variant="body2"
                color="textSecondary"
              >
                Chưa có bình luận nào.
              </Typography>

            )}


            {/* ADD COMMENT */}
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
                value={
                  commentInputs[
                    photo?._id
                  ] || ""
                }
                onChange={(e) =>
                  setCommentInputs({
                    ...commentInputs,

                    [photo?._id]:
                      e.target.value,
                  })
                }
              />



              <Button
                variant="contained"
                onClick={() =>
                  handleAddComment(
                    photo?._id
                  )
                }
              >
                Gửi
              </Button>

            </div>

          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserPhotos;