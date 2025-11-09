import HttpError from "../utils/HttpError.js";
import { getAllProducts, createProduct } from "../services/product.service.js";
import { productFullSchema } from "../schemas/product.schema.js";
import validateBody from "../utils/valodateBody.js";


export const getAllProductsController = async (req, res, next) => {
  try {
    const result = await getAllProducts();
    res.json(result);
  } catch (error) {
    next(HttpError(500, error.message));
  }
};

export const createProductController = async (req, res) => {
  validateBody(productFullSchema, req.body);
  const result = await createProduct(req.body);
  res.status(201).json(result);
};