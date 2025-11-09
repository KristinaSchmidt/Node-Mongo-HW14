import { Router } from "express";
import { createCategoryController, getAllCategoriesController } from "../controllers/category.controller.js";

const categoryRouter= Router();


categoryRouter.post("/", createCategoryController);
categoryRouter.get("/", getAllCategoriesController);

export default categoryRouter;