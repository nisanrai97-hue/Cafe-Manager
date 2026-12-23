import mongoose from "mongoose";
import Cafe from "../models/Cafe.js";
import Review from "../models/Review.js";
import User from "../models/User.js";

// Owners can set only these fields (rating comes from reviews)
const pickCafeFields = (body = {}) => {
  const data = {};
  for (const key of ["name", "address", "city", "description"]) {
    if (body[key] !== undefined) data[key] = body[key];
  }
  return data;
};

const hasValue = (value) => value !== undefined && value !== "";

// Get all cafes with search, pagination and sorting
export const getAllCafes = async (req, res, next) => {
  try {
    const {
      city,
      name,
      page = 1,
      limit = 10,
      sort = "createdAt",
    } = req.query;

    const escapeRegex = (value) =>
      value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const filter = {};

    if (city) {
      filter.city = {
        $regex: escapeRegex(city.trim()),
        $options: "i",
      };
    }

    if (name) {
      filter.name = {
        $regex: escapeRegex(name.trim()),
        $options: "i",
      };
    }

    const allowedSortFields = [
      "createdAt",
      "rating",
      "name",
    ];

    const sortField = allowedSortFields.includes(sort)
      ? sort
      : "createdAt";

    const pageNumber = Math.max(Number(page) || 1, 1);
    const limitNumber = Math.min(
      Math.max(Number(limit) || 10, 1),
      50
    );

    const skip = (pageNumber - 1) * limitNumber;

    const sortDirection = sortField === "name" ? 1 : -1;

    const cafes = await Cafe.find(filter)
      .populate("owner", "name email")
      .sort({ [sortField]: sortDirection })
      .skip(skip)
      .limit(limitNumber);

    const totalCafes = await Cafe.countDocuments(filter);

    res.status(200).json({
      success: true,
      cafes,
      page: pageNumber,
      limit: limitNumber,
      totalCafes,
      totalPages: Math.ceil(totalCafes / limitNumber),
    });
  } catch (error) {
    next(error);
  }
};

// Create a cafe
export const createCafe = async (req, res, next) => {
  try {
    const { latitude, longitude } = req.body || {};
    const location = {};
    if (hasValue(latitude)) location.latitude = Number(latitude);
    if (hasValue(longitude)) location.longitude = Number(longitude);

    const cafe = await Cafe.create({
      ...pickCafeFields(req.body),
      owner: req.user.id,
      location,
      image: req.file ? `/uploads/${req.file.filename}` : null,
    });

    res.status(201).json({
      success: true,
      message: "Cafe created successfully",
      data: { cafe },
    });
  } catch (error) {
    next(error);
  }
};

// Get cafe by ID
export const getCafeById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid cafe ID",
      });
    }

    const cafe = await Cafe.findById(req.params.id)
      .populate("owner", "name email");

    if (!cafe) {
      return res.status(404).json({
        success: false,
        message: "Cafe not found",
      });
    }

    res.status(200).json({
      success: true,
      cafe,
    });
  } catch (error) {
    next(error);
  }
};

// Update a cafe
export const updateCafe = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid cafe ID",
      });
    }

    const cafe = await Cafe.findById(req.params.id);

    if (!cafe) {
      return res.status(404).json({
        success: false,
        message: "Cafe not found",
      });
    }

    if (cafe.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own cafe",
      });
    }

    const updateData = pickCafeFields(req.body);

    const { latitude, longitude } = req.body || {};
    if (hasValue(latitude)) updateData["location.latitude"] = Number(latitude);
    if (hasValue(longitude)) updateData["location.longitude"] = Number(longitude);

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const updatedCafe = await Cafe.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Cafe updated successfully",
      cafe: updatedCafe,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a cafe
export const deleteCafe = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid cafe ID",
      });
    }

    const cafe = await Cafe.findById(req.params.id);

    if (!cafe) {
      return res.status(404).json({
        success: false,
        message: "Cafe not found",
      });
    }

    if (cafe.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own cafe",
      });
    }

    await cafe.deleteOne();
    await Review.deleteMany({ cafe: cafe._id });
    await User.updateMany(
      { favorites: cafe._id },
      { $pull: { favorites: cafe._id } }
    );

    res.status(200).json({
      success: true,
      message: "Cafe deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Get cafes belonging to logged-in owner
export const getMyCafes = async (req, res, next) => {
  try {
    const cafes = await Cafe.find({
      owner: req.user.id,
    })
      .populate("owner", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: cafes.length,
      cafes,
    });
  } catch (error) {
    next(error);
  }
};
