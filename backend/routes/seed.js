import express from "express";
import foodModel from "../models/foodModel.js";
import { food_list } from '..//assets/assets.js';


const router = express.Router();

router.post("/seed-food", async (req, res) => {
  try {
    await foodModel.insertMany(food_list);
    res.json({ message: "Food data inserted successfully!" });
  } catch (error) {
    res.status(500).json({ error });
  }
});

export default router;
