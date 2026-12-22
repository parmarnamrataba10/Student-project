

import express from "express";
import HttpError from "./middleware/HttpError.js";
import connectDB from "./config/connectDB.js";
import StudentRoutes from "./routes/student.routes.js";

const app = express();

app.use(express.json());

app.use("/student", StudentRoutes);

app.get("/", (req, res) => {
  res.json("hello");
});

// 404 Error Middleware
app.use((req, res, next) => {
  next(new HttpError("Requested route is not found", 404));
});

// Error Handling Middleware
app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  res.status(error.statuscode || 500).json({
    message: error.message || "Internal Server Error",
  });
});

const port = 3110;

async function startServer() {
  try {
    const connect = await connectDB();

    if (!connect) {
      throw new Error("failed to connect DB");
    }

    app.listen(port, (err) => {
      if (err) {
        throw new Error(err);
      }
      console.log(`server is running on ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
}

startServer();