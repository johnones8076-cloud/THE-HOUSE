const express = require("express");
const router = express.Router();

const {
  register,
  login,
  findId,
  getMe,
  getUsers,
  getUserById,
  deleteUser,
} = require("../controller/auth");

const {
  protect,
  adminOnly,
} = require("../middleware/auth");

const { rateLimit } = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

const findIdLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

router.post("/register", register);
router.post("/login", loginLimiter, login);
router.post("/find-id", findIdLimiter, findId);

router.get("/me", protect, getMe);

router.get("/users", protect, adminOnly, getUsers);
router.get("/users/:id", protect, adminOnly, getUserById);
router.delete("/users/:id", protect, adminOnly, deleteUser);

module.exports = router;