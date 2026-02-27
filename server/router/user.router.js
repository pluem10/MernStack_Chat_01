const express = require("express");
const router = express.Router();
const userController = require("../controller/user.controller");
const { protectedRoute } = require("../middleware/auth.middleware");
//localhost:5000/api/v1/auth/signup คือการสมัครสมาชิก
router.post("/signup", userController.signUp);
//localhost:5000/api/v1/auth/signin คือการเข้าสู่ระบบ
router.post("/signin", userController.signIn);
//localhost:5000/api/v1/auth/signout คือการออกจากระบบ
router.post("/signout", userController.signOut);
//localhost:5000/api/v1/auth/update-profile คือการอัพเดตข้อมูลโปรไฟล์ของผู้ใช้ที่ล็อกอินอยู่
router.put("/update-profile", protectedRoute, userController.updateProfile);
//  localhost:5000/api/v1/auth/check-auth คือการตรวจสอบว่าผู้ใช้ที่ล็อกอินอยู่ยังล็อกอินอยู่หรือไม่ (เช็ค token)
router.get("/check-auth", protectedRoute, userController.checkAuth);
// localhost:5000/api/v1/auth/users คือการดึงรายชื่อผู้ใช้ทั้งหมดมาแสดงในหน้าแชท (ยกเว้นตัวเอง)
router.get("/users", protectedRoute, userController.getUsers);

module.exports = router;
