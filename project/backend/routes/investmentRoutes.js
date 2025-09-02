const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middlewares/authMiddleware");
const investmentController = require("../controllers/investmentController");

router.post("/investments",verifyToken, investmentController.createInvestment);
router.get("/investments", verifyToken, investmentController.getMyInvestments);
router.get("/investments/:id", verifyToken, investmentController.getInvestmentById);
router.put("/investments/:id", verifyToken, investmentController.updateInvestment);
router.delete("/investments/:id", verifyToken, investmentController.deleteInvestment);

module.exports = router;