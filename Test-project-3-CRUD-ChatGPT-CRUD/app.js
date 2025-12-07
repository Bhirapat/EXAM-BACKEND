import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import productRoutes from "./routes/product.routes.js";
import stockRoutes from "./routes/stock.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/products", productRoutes);
app.use("/stocks", stockRoutes);

const port = process.env.PORT || 3003;

app.listen(port, () => {
  console.log("Server running on port " + port);
});
