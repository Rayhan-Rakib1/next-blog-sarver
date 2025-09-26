import compression from "compression";
import cors from "cors";
import express from "express";
import { userRouter } from "./user/user.routes";
import { postRouter } from "./post/post.routes";

const app = express();

// ✅ Middleware (before routes)
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(compression());
app.use(express.json()); // parse JSON body

// ✅ Routes
app.use('/api/v1/user', userRouter);
app.use('/api/v1/post', postRouter);

// Default route
app.get("/", (_req, res) => {
  res.send("API is running");
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

export default app;
