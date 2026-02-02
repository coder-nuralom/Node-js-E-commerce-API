import { Product } from "../models/product.model.js";

// add product
export const addProduct = async (req, res) => {
  if (Object.keys(req.body).length === 0) {
    return res.status(400).json({
      message: "Please Add a valid product",
      success: false,
    });
  }
  try {
    const product = await Product.create(req.body);
    return res.status(201).json({
      message: "Product added successfully.!",
      success: true,
      product,
    });
  } catch (error) {
    console.error(
      "Something went wrong.! Failed to add product :-",
      error.message,
    );
    return res.status(500).json({
      message: "Something went wrong.! Failed to add product.",
      success: false,
      error: error.message,
    });
  }
};

// get all product
export const getAllProducts = async (req, res) => {
  try {
    let allProducts = await Product.find();
    return res.status(200).json({
      success: true,
      message:
        allProducts.length > 0
          ? `${allProducts.length} Products Found.`
          : `No Product Found.`,
      products: allProducts,
    });
  } catch (error) {
    console.error(
      "Something went wrong.Failed to fetch product.!",
      error.message,
    );
    return res.status(500).json({
      message: "Something went wrong.Failed to fetch product",
      success: false,
    });
  }
};

// get product by id
export const getProductById = async (req, res) => {
  const { id } = req.params;
  try {
    let existingProduct = await Product.findById(id);
    if (!existingProduct) {
      return res.status(404).json({
        message: "Invalid ID. No product found.!",
        success: false,
      });
    }
    return res.status(200).json({
      success: true,
      product: existingProduct,
    });
  } catch (error) {
    console.error("Something went wrong. Failed to fetch product.!");
  }
};

// update Product by id
export const updateProductById = async (req, res) => {
  const { id } = req.params;
  try {
    let product = await Product.findByIdAndUpdate(id, req.body, { new: true });
    if (!product) {
      return res.status(404).json({
        message: "Invalid ID. No product found.!",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Product updated successfully.!",
      success: true,
      updated_product: product,
    });
  } catch (error) {
    console.error(
      "something went wrong. Failed to fetch product.",
      error.message,
    );
    return res.status(500).json({
      message: "something went wrong. Failed to fetch product.",
      success: false,
    });
  }
};

// delete product by id
export const deleteProudctById = async (req, res) => {
  const { id } = req.params;
  try {
    let deletedProduct = await Product.findByIdAndDelete(id);
    if (!deletedProduct) {
      return res.status(404).json({
        message: "Product Not Found.",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Product deleted successfully.!",
      success: true,
      deletedProduct,
    });
  } catch (error) {
    console.error(
      "something went wrong.!Failed to delete product.",
      error.message,
    );
    return res.status(500).json({
      message: "Something went wrong. Failed to delete product.!",
      success: false,
    });
  }
};
