const express = require("express");
const router = express.Router();
//const { verifyToken } = require("../middlewares/authMiddleware");
const marketController = require("../controllers/marketController");
console.log("✅ marketRoutes נטען");
router.get("/market", (req, res) => {
  console.log("🎯 נכנסנו ל־/api/market");
  res.json({ message: "הצלחנו להתחבר למארקט ✅" });
});
module.exports = router;