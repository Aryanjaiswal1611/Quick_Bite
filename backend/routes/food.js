const express = require('express');
const router = express.Router();
const FoodItem = require('../models/FoodItem');
const { asyncHandler } = require('../utils/response');

// ── GET /api/foods ──────────────────────────────────────────────────────────
router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const foods = await FoodItem.find({ availability: true })
      .populate('restaurantId', 'restaurantName branchName isLoggedIn isActive')
      .sort({ category: 1, food_name: 1 });
    return res.json({ success: true, foods });
  })
);

// ── GET /api/foods/categories ───────────────────────────────────────────────
router.get(
  '/categories',
  asyncHandler(async (_req, res) => {
    const categories = await FoodItem.distinct('category', { availability: true });
    return res.json({ success: true, categories: categories.sort() });
  })
);

// ── GET /api/foods/featured ─────────────────────────────────────────────────
router.get(
  '/featured',
  asyncHandler(async (_req, res) => {
    const foods = await FoodItem.find({ availability: true, is_featured: true })
      .populate('restaurantId', 'restaurantName branchName isLoggedIn isActive')
      .limit(6);
    return res.json({ success: true, foods });
  })
);

// ── GET /api/foods/recommended ──────────────────────────────────────────────
router.get(
  '/recommended',
  asyncHandler(async (_req, res) => {
    // Only promote dishes with customer feedback and an average rating of 3+
    // so popularity alone cannot recommend a poorly rated item.
    const foods = await FoodItem.find({
      availability: true,
      ratingCount: { $gt: 0 },
      // Compare the unrounded sum to 3 * count, avoiding a 2.96 average
      // rounded to 3.0 accidentally crossing the recommendation threshold.
      $expr: {
        $gte: [
          { $ifNull: ['$ratingTotal', { $multiply: ['$averageRating', '$ratingCount'] }] },
          { $multiply: [3, '$ratingCount'] },
        ],
      },
    })
      .populate('restaurantId', 'restaurantName branchName isLoggedIn isActive')
      .sort({ averageRating: -1, orderCount: -1 })
      .limit(4);
    return res.json({ success: true, foods });
  })
);

// ── GET /api/foods/:id ──────────────────────────────────────────────────────
router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const food = await FoodItem.findById(req.params.id).populate(
      'restaurantId',
      'restaurantName branchName isLoggedIn isActive'
    );
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found.' });
    }
    return res.json({ success: true, food });
  })
);

module.exports = router;
