import express from "express";
import { productController } from "../controller/product.controller.js";

const router = express.Router();

router.get("/", productController.list);
router.get("/:id", productController.get);
router.post("/", productController.create);
router.put("/:id", productController.update);
router.delete("/:id", productController.delete);

export default router;
