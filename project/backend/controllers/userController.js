const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

exports.registerUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // בדיקה אם המשתמש כבר קיים
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "משתמש עם האימייל הזה כבר קיים" });
    }

    // יצירת salt והצפנת הסיסמה
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // יצירת משתמש עם סיסמה מוצפנת
    const newUser = new User({
      ...req.body,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({
      message: "נרשמת בהצלחה",
      user: {
        id: newUser._id,
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "שגיאה ברישום משתמש", error });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "אימייל לא קיים במערכת " });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "סיסמה שגויה" });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "3h",
    });
    res.status(200).json({
      message: "התחברות בהצלחה",
      token,
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "שגיאה בהתחברות", error });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).send(users);
  } catch (error) {
    res.status(500).send({
      message: "שגיאה בשליפת המשתמשים",
      error,
    });
  }
};

exports.getUserById = async (req, res) => {
  try {
    if (req.params.id !== req.user.id) {
      return res.status(403).json({ message: "אסור: ניתן לגשת רק למשתמש שלך" });
    }

    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).send({ message: "משתמש לא נמצא במערכת " });
    }
    res.status(200).send(user);
  } catch (error) {
    res.status(500).send({
      message: "שגיאה בשליפת המשתמש ",
      error,
    });
  }
};
exports.updateUser = async (req, res) => {
  try {
    if (req.params.id !== req.user.id) {
      return res
        .status(403)
        .json({ message: "אסור: ניתן לעדכן רק את המשתמש שלך" });
    }
    const userId = req.params.id;
    const allowed = [
      "firstName",
      "lastName",
      "maritalStatus",
      "children",
      "city",
    ];
    const updates = {};
    for (const key of allowed) {
      if (Object.prototype.hasOwnProperty.call(req.body, key)) {
        updates[key] = req.body[key];
      }
    }
    const updateUser = await User.findByIdAndUpdate(userId, updates, {
      new: true,
      runValidators: true,
    }).select("-password");
    if (!updateUser) {
      return res.status(404).send({ message: "משתמש לא נמצא " });
    }
    res.status(200).send({ message: "המשתמש עודכן בהצלחה ", user: updateUser });
  } catch (error) {
    res.status(500).send({ message: "שגיאה בעדכון משתמש", error });
  }
};
exports.deleteUser = async (req, res) => {
  try {
    if (req.params.id !== req.user.id) {
      return res.status(403).json({ message: "אסור: ניתן למחוק רק את המשתמש שלך" });
    }

    const userId = req.params.id;
    const deleteUser = await User.findByIdAndDelete(userId);
    if (!deleteUser) {
      return res.status(404).json({ message: "משתמש לא נמצא" });
    }
    return res.status(200).json({ message: "המשתמש נמחק בהצלחה" });
  } catch (error) {
    return res.status(500).json({ message: "שגיאה במחיקת משתמש", error });
  }
};
