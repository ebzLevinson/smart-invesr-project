const mongoose = require("mongoose");

exports.getMarket = async (req, res) => {
  try {
    console.log("בתוך מרקט");
    return res.status(200).json({
      message: "הצלחנו להתחבר למארקט ✅"
    });
  } catch (error) {
    return res.status(500).json({
      message: "שגיאה בבדיקת החיבור למארקט",
      error: error.message,
    });
  }
};