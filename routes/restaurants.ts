import express from "express";
import { validate } from "../middlewares/validate.js";
import { RestaurantSchema } from "../schemas/restaurant.js";
import { initializeRedisClient } from "../utils/client.js";
const router = express.Router();

router.post("/", validate(RestaurantSchema), async (req, res) => {
  const data = req.body;
  const client = await initializeRedisClient();
  res.send("Hello world");
});

export default router;
