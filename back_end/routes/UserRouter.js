const express = require("express");
const User = require("../db/userModel");
const Photo = require("../db/photoModel");
const auth = require("../middleware/auth")
const router = express.Router();

router.get("/list", auth, async (request, response) => {
  try {
    const users = await User.find({}).select("_id first_name last_name");
    const allPhotos = await Photo.find({});

    const allCommentsInSystem = allPhotos.flatMap(photo => photo.comments || []);

    const userswithcount = await Promise.all(
      users.map(async (user) => {
     
        const photoCount = await Photo.countDocuments({ user_id: user._id });
        const cmtCount = allCommentsInSystem.filter(
          (comment) => comment.user_id && comment.user_id.toString() === user._id.toString()
        ).length;

        return {
          _id: user._id,
          first_name: user.first_name,
          last_name: user.last_name,
          photoCount: photoCount,
          cmtCount: cmtCount,
        };
      })
    );
    response.status(200).send(userswithcount);
  } catch (error) {
    console.error("Lỗi lấy danh sách user:", error);
    response.status(500).send({ message: "Lỗi hệ thống khi lấy danh sách" });
  }
});


router.get("/:id", auth, async (request, response) => {
  const id = request.params.id;
  try {
    const user = await User.findById(id).select(
      "_id first_name last_name location description occupation"
    );
    
    if (!user) {
      return response
        .status(400)
        .send({ message: "Không tìm thấy người dùng với ID này" });
    }

    response.status(200).send(user);
  } catch (error) {
  
    response.status(400).send({ message: "ID người dùng không hợp lệ" });
  }
});
router.get("/commentsOfUser/:userId", auth, async (req, res) => {
  try {
    const targetUserId = req.params.userId;

   
    const user = await User.findById(targetUserId, "first_name last_name");
    if (!user) {
      return res.status(404).json({ message: "Người dùng không tồn tại" });
    }

   
    const allPhotos = await Photo.find({});
    const resultComments = [];

    
    for (const photo of allPhotos) {
      
      if (photo && photo.comments && Array.isArray(photo.comments)) {
        for (const comment of photo.comments) {
          
  
          if (comment && comment.user_id) {
            
           
            const commenterId = comment.user_id._id 
              ? comment.user_id._id.toString() 
              : comment.user_id.toString();

           
            if (commenterId === targetUserId) {
              resultComments.push({
                commentId: comment._id,
                commentText: comment.comment,
                dateTime: comment.date_time,
                photoId: photo._id,        
                photoFileName: photo.file_name,
                photoOwnerId: photo.user_id  
              });
            }
          }
        }
      }
    }

   
    return res.status(200).json({
      userRealName: `${user.first_name} ${user.last_name}`,
      comments: resultComments
    });

  } catch (error) {
    
    console.error("Lỗi chi tiết tại API commentsOfUser:", error);
    return res.status(500).json({ message: "Lỗi hệ thống khi lấy bình luận", error: error.message });
  }
});
module.exports = router;
