import express from "express";
import { stockController } from "../controller/stock.controller.js";

const router = express.Router();

router.get("/product/:id", stockController.listByProduct);
router.post("/", stockController.create);
router.delete("/:id", stockController.delete);

export default router;
