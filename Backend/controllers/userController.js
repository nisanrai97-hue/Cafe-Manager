import User from "../models/User.js";
import Cafe from "../models/Cafe.js";

export const addFavorite = async (req, res, next) => {
  try {
    const { cafeId } = req.params;

    const cafe = await Cafe.findById(cafeId);

    if (!cafe) {
      return res.status(404).json({
        message: "Cafe not found",
      });
    }

    const user = await User.findById(req.user.id);

    if (user.favorites.includes(cafeId)) {
      return res.status(400).json({
        message: "Cafe is already in favorites",
      });
    }

    user.favorites.push(cafeId);

    await user.save();

    res.status(200).json({
      message: "Cafe added to favorites",
      favorites: user.favorites,
    });
  } catch (error) {
    next(error);
  }
};
export const getFavorites = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)
      .select("-password")
      .populate("favorites");

    res.status(200).json({
      favorites: user.favorites,
    });
  } catch (error) {
    next(error);
  }
};
export const removeFavorite = async (req, res, next) => {
  try {
    const { cafeId } = req.params;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const favoriteExists = user.favorites.some(
      (favorite) => favorite.toString() === cafeId
    );

    if (!favoriteExists) {
      return res.status(400).json({
        message: "Cafe is not in favorites",
      });
    }

    user.favorites = user.favorites.filter(
      (favorite) => favorite.toString() !== cafeId
    );

    await user.save();

    res.status(200).json({
      message: "Cafe removed from favorites",
      favorites: user.favorites,
    });
  } catch (error) {
    next(error);
  }
};
