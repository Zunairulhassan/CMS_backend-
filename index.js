// import dotenv from 'dotenv';
// dotenv.config();
// import express from "express";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import morgan from "morgan";
// import helmet from "helmet";
// import connectDB from "./config/db.js";
// import userRouter from "./router/user.route.js";
// import cartLactureRouter from "./router/cartLacture.route.js";
// import teacherCartRouter from './router/teacherCart.route.js';

// const app = express();
// app.use(cors({
//     origin: "http://localhost:5173", // frontend URL
//     credentials: true
// }));
// app.use(express.json());
// app.use(cookieParser());
// app.use(morgan("dev"));
// app.use(helmet(
//     {
//         crossOriginResourcePolicy: false,
//     }
// ));


// app.get("/", (request, response) => {
//     response.json({
//         message: "Server is running " + (process.env.PORT || "")
//     });
// });

// app.use('/api/user', userRouter);
// app.use('/api/lacture', cartLactureRouter);
// app.use('/api/teacher', teacherCartRouter);
// connectDB().then(() => {
//     app.listen(process.env.PORT || 5001, () => {
//         console.log("Server is running on port", process.env.PORT || 5001);
//     });
// }).catch((err) => {
//     console.error("Failed to start server:", err);
// });

import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import helmet from "helmet";

import connectDB from "./config/db.js";
import userRouter from "./router/user.route.js";
import cartLactureRouter from "./router/cartLacture.route.js";
import teacherCartRouter from "./router/teacherCart.route.js";

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Server is running!" });
});

// Routes
app.use("/api/user", userRouter);
app.use("/api/lacture", cartLactureRouter);
app.use("/api/teacher", teacherCartRouter);

// START SERVER (MOST IMPORTANT)
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server running on port", PORT);
  });
}).catch((err) => {
  console.log("DB connection failed", err);
});
