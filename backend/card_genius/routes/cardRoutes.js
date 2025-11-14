const express = require("express");
const router = express.Router();
const {
    getCategories,
    getCardById,
    calculateList
} = require("../controllers/cardController");

// Route definitions
router.get("/categories", getCategories);
router.post("/calculate-list", calculateList);
router.get("/cards/:id", getCardById);

module.exports = router;