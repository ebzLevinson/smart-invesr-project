const mongoose = require("mongoose");
const Investment = require("../models/Investment");
exports.createInvestment = async (req, res) => {
  try {
    const { title, amount, date } = req.body;
    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ message: "title חובה (מחרוזת לא ריקה)" });
    }
    if (
      amount === undefined ||
      typeof amount !== "number" ||
      Number.isNaN(amount) ||
      amount < 0
    ) {
      return res.status(400).json({ message: "amount חייב להיות מספר ≥ 0" });
    }
    const ownerId = req.user.id;
    const parsedDate = date ? new Date(date) : undefined;
    if (parsedDate && isNaN(parsedDate.getTime())) {
      return res.status(400).json({ message: "date לא תקין" });
    }
    const investment = await Investment.create({
      title: title.trim(),
      amount,
      date: parsedDate,
      userId: ownerId,
    });

    return res.status(201).json({
      message: "ההשקעה נוצרה בהצלחה",
      investment,
    });
  } catch (error) {
    res.status(500).json({ message: "שגיאה ביצירת ההשקעה", error });
  }
};
exports.getMyInvestments = async (req, res) => {
  try {
    const investments = await Investment.find({ userId: req.user.id }).sort({
      date: -1,
    });
    return res.status(200).json({
      count: investments.length,
      investments,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "שגיאה בשליפת השקעות", error: error.message });
  }
};
exports.getInvestmentById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "מזהה השקעה לא תקין" });
    }
    const investment = await Investment.findById(id);
    if (!investment) {
      return res.status(404).json({ message: "השקעה לא נמצאה" });
    }
    if (investment.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "אסור: ניתן לגשת רק להשקעות שלך" });
    }
    return res.status(200).json(investment);
  } catch (error) {
    return res.status(500).json({ message: "שגיאה בשליפת השקעה", error: error.message });
  }
};
exports.updateInvestment = async (req,res)=>{
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
          return res.status(400).json({ message: "מזהה השקעה לא תקין" });
        }
        const existing = await Investment.findById(id);
        if (!existing) {
          return res.status(404).json({ message: "השקעה לא נמצאה" });
        }
        if (existing.userId.toString() !== req.user.id) {
          return res.status(403).json({ message: "אסור: ניתן לעדכן רק השקעות שלך" });
        }
        const allowed = ["title", "amount", "date"];
        const updates = {};
        if (Object.prototype.hasOwnProperty.call(req.body, "title")) {
          const t = req.body.title;
          if (!t || typeof t !== "string" || !t.trim()) {
            return res.status(400).json({ message: "title חובה (מחרוזת לא ריקה)" });
          }
          updates.title = t.trim();
        }
        if (Object.prototype.hasOwnProperty.call(req.body, "amount")) {
          const a = req.body.amount;
          if (a == null || typeof a !== "number" || !Number.isFinite(a) || a < 0) {
            return res.status(400).json({ message: "amount חייב להיות מספר ≥ 0" });
          }
          updates.amount = a;
        }
        if (Object.prototype.hasOwnProperty.call(req.body, "date")) {
          const d = new Date(req.body.date);
          if (Number.isNaN(d.getTime())) {
            return res.status(400).json({ message: "date לא תקין" });
          }
          updates.date = d;
        }
        if (Object.keys(updates).length === 0) {
          return res.status(400).json({ message: "לא נשלחו שדות מותרים לעדכון" });
        }
        const updated = await Investment.findByIdAndUpdate(
          id,
          { $set: updates },
          { new: true, runValidators: true, overwrite: false }
        );
        return res.status(200).json({ message: "ההשקעה עודכנה בהצלחה", investment: updated });
      } catch (error) {
        return res.status(500).json({ message: "שגיאה בעדכון השקעה", error: error.message });
      }
};
exports.deleteInvestment = async (req, res) => {
    try {
      const { id } = req.params;
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "מזהה השקעה לא תקין" });
      }
      const investment = await Investment.findById(id);
      if (!investment) {
        return res.status(404).json({ message: "השקעה לא נמצאה" });
      }
      if (investment.userId.toString() !== req.user.id) {
        return res.status(403).json({ message: "אסור: ניתן למחוק רק השקעות שלך" });
      }
      await investment.deleteOne();
      return res.status(200).json({ message: "השקעה נמחקה בהצלחה" });
    } catch (error) {
      return res.status(500).json({ message: "שגיאה במחיקת השקעה", error: error.message });
    }
};