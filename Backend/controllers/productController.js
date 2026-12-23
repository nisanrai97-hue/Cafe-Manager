
import mongoose from "mongoose";
import Product from "../models/Product.js";
import Cafe from "../models/Cafe.js";

// 1. Add a product with an uploaded image
export const createProduct = async (req, res) => {
  try {
    const { name, category, description, price, available, cafe } = req.body;

    if (!name || !category || price === undefined || !cafe) {
      return res.status(400).json({
        message: "Name, category, price and cafe are required",
      });
    }

    if (!mongoose.isValidObjectId(cafe)) {
      return res.status(400).json({
        message: "Invalid cafe ID",
      });
    }

    const ownedCafe = await Cafe.findOne({
      _id: cafe,
      owner: req.user.id,
    });

    if (!ownedCafe) {
      return res.status(403).json({
        message: "You can only add products to your own cafes",
      });
    }

    const product = await Product.create({
      name,
      category,
      description,
      price,
      image: req.file ? `/uploads/${req.file.filename}` : null,
      available:
        available === undefined ? true : available === "true" || available === true,
      cafe,
      owner: req.user.id,
    });

    res.status(201).json({
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add product",
      error: error.message,
    });
  }
};

// 2. Get available products for a particular cafe
export const getProductsByCafe = async (req, res) => {
  try {
    const { cafeId } = req.params;

    if (!mongoose.isValidObjectId(cafeId)) {
      return res.status(400).json({
        message: "Invalid cafe ID",
      });
    }

    const products = await Product.find({
      cafe: cafeId,
      available: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch cafe products",
      error: error.message,
    });
  }
};

// 3. Get all products belonging to the logged-in owner
export const getMyProducts = async (req, res) => {
  try {
    const filter = {
      owner: req.user.id,
    };

    if (req.query.cafeId) {
      if (!mongoose.isValidObjectId(req.query.cafeId)) {
        return res.status(400).json({
          message: "Invalid cafe ID",
        });
      }

      const ownedCafe = await Cafe.findOne({
        _id: req.query.cafeId,
        owner: req.user.id,
      });

      if (!ownedCafe) {
        return res.status(403).json({
          message: "This cafe does not belong to you",
        });
      }

      filter.cafe = req.query.cafeId;
    }

    const products = await Product.find(filter)
      .populate("cafe", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch your products",
      error: error.message,
    });
  }
};

// 4. Update a product and optionally replace its image
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const product = await Product.findOne({
      _id: id,
      owner: req.user.id,
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found or you do not own it",
      });
    }

    const allowedFields = [
      "name",
      "category",
      "description",
      "price",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    if (req.body.available !== undefined) {
      product.available =
        req.body.available === "true" || req.body.available === true;
    }

    // Replace image only when a new file is uploaded
    if (req.file) {
      product.image = `/uploads/${req.file.filename}`;
    }

    await product.save();

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update product",
      error: error.message,
    });
  }
};

// 5. Delete a product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const product = await Product.findOneAndDelete({
      _id: id,
      owner: req.user.id,
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found or you do not own it",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete product",
      error: error.message,
    });
  }
};
