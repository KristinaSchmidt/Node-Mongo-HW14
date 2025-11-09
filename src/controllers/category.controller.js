import HttpError from "../utils/HttpError.js";
import { createCategory, getAllCategories } from "../services/category.service.js";

export const getAllCategoriesController = async (req, res, next) => {
  try {
    const result = await getAllCategories();
    res.json(result);
  } catch (error) {
    next(HttpError(500, error.message));
  }
};

export const createCategoryController = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name?.trim()) {
      return next(HttpError(400, "Category name is required"));
    }
    const result = await createCategory({ name: name.trim() });
    res.status(201).json(result);
  } catch (error) {
    next(HttpError(500, error.message));
  }
};