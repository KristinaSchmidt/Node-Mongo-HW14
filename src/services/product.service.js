import Product from "../db/models/Product.js";
import Category from "../db/models/Category.js";


export const getAllProducts = () => Product.find().populate("category", "name");

export const createProduct = async ({ name, price, categoryId }) => {
  const exists = await Category.findById(categoryId);
  if (!exists) {
    const err = new Error("Category not found");
    err.status = 404;
    throw err;
  }
  return Product.create({ name, price, category: categoryId });
};