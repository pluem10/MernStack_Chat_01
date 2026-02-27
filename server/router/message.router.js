const express = require("express");
const Message = require("../model/message.model");
const router = express.Router();
const {
  getUserForSidebar,
  getMessages,
  sendMessage,
  deleteMessage,
} = require("../controller/message.controller");
const { protectedRoute } = require("../middleware/auth.middleware");

// localhost:5000/api/v1/messages/users คือการดึงรายชื่อผู้ใช้ทั้งหมดมาแสดงใน sidebar
router.get("/users", protectedRoute, getUserForSidebar);
// localhost:5000/api/v1/messages/:id คือการดึงข้อความทั้งหมดระหว่างผู้ใช้ที่ล็อกอินอยู่กับผู้ใช้ที่มี id ตรงกับ :id มาแสดงในหน้าแชท
router.get("/:id", protectedRoute, messageController.getMessages);
// localhost:5000/api/v1/messages/ คือการส่งข้อความจากผู้ใช้ที่ล็อกอินอยู่ไปยังผู้ใช้ที่มี id ตรงกับ :id
router.post("/", protectedRoute, messageController.sendMessage);
// localhost:5000/api/v1/messages/:id คือการลบข้อความที่มี id ตรงกับ :id
// router.delete("/:id", protectedRoute, messageController.deleteMessage);

module.exports = router;
