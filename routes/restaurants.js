import { Router } from "express";
import { body, param, query, validationResult } from "express-validator";
import {
  addNewRestaurant,
  getAllRestaurants,
  getRestaurantById,
  updateRestaurantById,
  deleteRestaurantById
} from "../db.js";
import { wrap } from "../utils/wrap.js";
import { authenticateToken } from "../middleware/auth.js";

const router = Router();

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

router.post(
  "/",
  authenticateToken,
  body("name").isString().notEmpty(),
  handleValidation,
  wrap(async (req, res) => {
    const created = await addNewRestaurant(req.body);
    res.status(201).json(created);
  })
);

router.get(
  "/",
  query("page").toInt().isInt({ min: 1 }),
  query("perPage").toInt().isInt({ min: 1, max: 100 }),
  query("borough").optional().isString(),
  handleValidation,
  wrap(async (req, res) => {
    const { page, perPage, borough } = req.query;
    const data = await getAllRestaurants(page, perPage, borough);
    res.json(data);
  })
);

router.get(
  "/:id",
  param("id").isMongoId(),
  handleValidation,
  wrap(async (req, res) => {
    const doc = await getRestaurantById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Not found" });
    res.json(doc);
  })
);

router.put(
  "/:id",
  authenticateToken,
  param("id").isMongoId(),
  handleValidation,
  wrap(async (req, res) => {
    const updated = await updateRestaurantById(req.body, req.params.id);
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  })
);

router.delete(
  "/:id",
  authenticateToken,
  param("id").isMongoId(),
  handleValidation,
  wrap(async (req, res) => {
    await deleteRestaurantById(req.params.id);
    res.status(204).send();
  })
);

export default router;
