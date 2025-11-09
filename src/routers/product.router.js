import { Router } from "express";
import { createProductController, getAllProductsController } from "../controllers/product.controller.js";

const productRouter= Router();


productRouter.post("/", createProductController);
productRouter.get("/", getAllProductsController);

export default productRouter;