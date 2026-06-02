const express = require("express");
const User = require("../db/userModel");
const Photo = require("../db/photoModel");
const auth = require("../middleware/auth")
const router = express.Router();

router.get("/list",auth, async (request, response) => {
  try {
    const users = await User.find({});
    response.status(200).send(users);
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

module.exports = router;
