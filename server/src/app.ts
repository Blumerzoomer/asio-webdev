import express from "express";
import path from "path";
import manychatRouter from "./routers/manychat.router.js";
import videoRouter from "./routers/videoRouter.js";
import dotenv from "dotenv";
import errorMiddleware from "./middleware/error.middleware.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Range, Content-Type");
  res.setHeader("Access-Control-Expose-Headers", "Content-Range, Content-Length, Accept-Ranges");

  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json());

app.use("/videos", express.static(path.join(process.cwd(), "uploads", "videos")));

app.get("/", (req, res) => {
  res.send("Hello from server!");
});

app.use("/api/manychat", manychatRouter);
app.use("/api", videoRouter);

app.use((req, res, next) => {
  res.status(404).json({ success: false, message: "Not Found" });
});

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
