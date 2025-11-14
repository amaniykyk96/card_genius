const getModel = require("../utils/getModel");
const dotenv = require('dotenv');
dotenv.config();

let SHOPPING_CONSTANT = process.env.SHOPPING_CONSTANT
let FUEL_CONSTANT = process.env.FUEL_CONSTANT
let FOOD_CONSTANT = process.env.FOOD_CONSTANT
let TRAVEL_CONSTANT = process.env.TRAVEL_CONSTANT

const getCategories = async (req, res) => {
  const categoriesModel = getModel("categories");
  try {
    const data = await categoriesModel.findMany();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching categories" });
  }
}

const getCardById = async (req, res) => {
  const { id } = req.params;
  const cardModel = getModel("cards");

  try {
    const card = await cardModel.findUnique({
      where: { id: Number(id) },
      include: {
        banks: true,              // fetch bank details
        card_features: true,          // fetch card_features
        eligibility_criteria: true,       // fetch eligibility_criteria
        category_savings: {
          include: {
            categories: true       // fetch categories inside category_savings
          }
        }
      }
    });

    if (!card) {
      return res.status(404).json({ message: "Card not found" });
    }

    res.status(200).json({
      card_id: card.id,
      card_name: card.name,
      bank_name: card.banks?.name,
      annual_fee: card.annual_fee,

      features: card.card_features.map(f => f.feature_description),

      eligibility: card.eligibility_criteria || {},

      savings_breakdown: card.category_savings.map(s => ({
        category: s.category_id,
        key: s.categories.key,
        savings_percent: s.savings_percent
      }))
    });

  } catch (err) {
    console.error("Error fetching card details:", err);
    res.status(500).json({ message: "Error fetching card details" });
  }
};

const calculateList = async (req, res) => {

  //console.log(`Travel Constant: ${TRAVEL_CONSTANT}, Shopping Constant: ${SHOPPING_CONSTANT}, Fuel Constant: ${FUEL_CONSTANT}, Food Constant: ${FOOD_CONSTANT}`);

  const cardModel = getModel("cards");
  try {
    
    const { travel, shopping, fuel, food } = req.body;

    if (!travel && !shopping && !fuel && !food) {
      return res.status(400).json({
        message: "At least one category input is required"
      });
    }

    const cards = await cardModel.findMany({
      include: {
        banks: true,
        category_savings: {
          include: { categories: true }
        }
      }
    });

    const results = cards.map(card => {

      //console.log(`Calculating savings for card: ${card.name}`);

      let travelPercent = 0, shoppingPercent = 0, fuelPercent = 0, foodPercent = 0;

      // extract category percentages
      card.category_savings.forEach(s => {
        const k = s.categories.key;
        if (k === "travel") travelPercent = Number(s.savings_percent) || 0;
        if (k === "shopping") shoppingPercent = Number(s.savings_percent) || 0;
        if (k === "fuel") fuelPercent = Number(s.savings_percent) || 0;
        if (k === "food") foodPercent = Number(s.savings_percent) || 0;
      });

      //console.log(`Card: ${card.name} | Travel: ${travelPercent}, Shopping: ${shoppingPercent}, Fuel: ${fuelPercent}, Food: ${foodPercent}`);

      //Assumptions 
      // In the formula 
      //save_monthly = (travel * 0.4 * TRAVEL_CONSTANT) + 
      // (shopping * 0.5 * //SHOPING_CONSTANT) + (fuel * 0.6 * FUEL_CONSTANT) + (food * 0.7 * FOOD_CONSTANT)
      //saving_in_category = user_category_input * (card_category_saving_percent / 100)

      // calculate individual category savings
      const travelSaving = travel ? travel * (travelPercent / 100) : 0;
      const shoppingSaving = shopping ? shopping * (shoppingPercent / 100) : 0;
      const fuelSaving = fuel ? fuel * (fuelPercent / 100) : 0;
      const foodSaving = food ? food * (foodPercent / 100) : 0;

      //console.log(`Card: ${card.name} | Travel Saving: ${travelSaving}, Shopping Saving: ${shoppingSaving}, Fuel Saving: ${fuelSaving}, Food Saving: ${foodSaving}`);

      // main formula
      const save_monthly =
        (travelSaving ? travelSaving * 0.4 * TRAVEL_CONSTANT : 0) +
        (shoppingSaving ? shoppingSaving * 0.5 * SHOPPING_CONSTANT : 0) +
        (fuelSaving ? fuelSaving * 0.6 * FUEL_CONSTANT : 0) +
        (foodSaving ? foodSaving * 0.7 * FOOD_CONSTANT : 0);

        //console.log(`Card: ${card.name} | Monthly Savings: ${save_monthly}`);

      const total_savings = save_monthly * 12;
      const net_savings = total_savings - (card.annual_fee || 0);

      return {
        card_id: card.id,
        card_name: card.name,
        bank_name: card.banks.name,
        rating: card.rating,
        reviews_count: card.reviews_count,
        best_for: card.best_for,
        annual_fee: card.annual_fee,

        category_savings: {
          travel: travelPercent,
          shopping: shoppingPercent,
          fuel: fuelPercent,
          food: foodPercent
        },

        save_monthly: Number(save_monthly.toFixed(2)),
        total_savings: Number(total_savings.toFixed(2)),
        net_savings: Number(net_savings.toFixed(2))
      };
    });

    // remove cards with negative net savings
    const positiveOnly = results.filter(c => c.net_savings > 0);

    // sort by save_monthly DESC
    const sorted = positiveOnly.sort((a, b) => b.net_savings - a.net_savings);

    // return top 3 or all
    const output = sorted.length > 3 ? sorted.slice(0, 3) : sorted;

    return res.status(200).json(output);

  } catch (err) {
    console.error("Error in calculate-list:", err);
    res.status(500).json({ message: "Error calculating savings" });
  }
};



module.exports = {
  getCategories,
  calculateList,
  getCardById
};