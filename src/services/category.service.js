import Category from "../db/models/Category.js";

export const getAllCategories = () => Category.find();

export const createCategory = (payload) => Category.create(payload);