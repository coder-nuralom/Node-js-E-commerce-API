import express from "express";
import mongoose from "mongoose";
import { config } from "dotenv";
import userRouter from "./routes/user.routes.js";
import productRouter from "./routes/product.routes.js";
import cartRouter from "./routes/cart.routes.js";

config({ path: `.env` });

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    message: "this is home route. Everithing is okey.",
  });
});

// user Router
app.use("/api/user", userRouter);

// product Router
app.use("/api/product", productRouter);

// cart Router
app.use("/api/cart", cartRouter);

const connectDB = async (req, res) => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "Nodejs_Ecommerce_api",
    });
    console.log("Database connected successfully.!");
  } catch (error) {
    console.error("Failed to connect database.!");
    process.exit(1);
  }
};

const port = process.env.PORT;
connectDB().then(() => {
  app.listen(port, () => {
    console.log(`server is running on port ${port}`);
  });
});
