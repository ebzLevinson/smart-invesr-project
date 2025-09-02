const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const {
  validateUser,
  checkValidation,
} = require("../middlewares/userValidation");
const { verifyToken } = require("../middlewares/authMiddleware");

router.post("/users",validateUser,checkValidation,userController.registerUser);
router.get("/users", verifyToken, userController.getAllUsers);
router.post("/login", userController.loginUser);
router.get("/users/:id", verifyToken, userController.getUserById);
router.put("/users/:id", verifyToken, userController.updateUser);
router.delete("/users/:id", verifyToken, userController.deleteUser);

module.exports = router;
