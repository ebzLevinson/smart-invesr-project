const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");
const userRoutes = require("./routes/userRoutes");
const investmentRoutes = require("./routes/investmentRoutes");
const errorHandler = require("./middlewares/errorHandler");
const marketRoutes = require("./routes/marketRoutes"); // ✅ חיבור לראוטס החדש
const helmet = require("helmet"); 
const rateLimit = require("express-rate-limit");
require("dotenv").config();



const app = express();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 דקות
  max: 100, // מקסימום 100 בקשות
  message: "יותר מדי בקשות מה-IP הזה, נסי שוב מאוחר יותר"
});

app.use(helmet());    
app.use(limiter); 
app.use(cors());
app.use(express.json());

// ✅ כל הראוטים תחת /api
app.use("/api", userRoutes);
app.use("/api", investmentRoutes);
app.use("/api", marketRoutes); // 👈 עכשיו marketRoutes גם תחת /api

app.get("/", (req, res) => {
  res.send("השרת רץ ומחובר ל-MongoDB!");
});

app.use((req, res, next) => {              
  const error = new Error(`נתיב לא נמצא - ${req.originalUrl}`); 
  res.status(404); 
  next(error);     
});
app.use(errorHandler);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ התחברת בהצלחה ל-MongoDB"))
  .catch((err) => console.error("❌ שגיאה בחיבור ל-MongoDB:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 השרת פועל על פורט ${PORT}`);
});
