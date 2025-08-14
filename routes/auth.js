import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { body, validationResult } from "express-validator";
import User from "../models/User.js";

const router = Router();

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

router.post(
  "/register",
  body("email").isEmail(),
  body("password").isLength({ min: 6 }),
  handleValidation,
  async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const passwordHash = await bcrypt.hash(password, 10);
      const user = await User.create({ email, passwordHash });
      res.status(201).json({ id: user._id, email: user.email });
    } catch (e) {
      if (e.code === 11000) return res.status(409).json({ message: "Email already registered" });
      next(e);
    }
  }
);

router.post(
  "/login",
  body("email").isEmail(),
  body("password").isString(),
  handleValidation,
  async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).lean(false);
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    const token = jwt.sign({ sub: user._id.toString(), role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.cookie("token", token, { httpOnly: true, sameSite: "lax", maxAge: 86400000 });
    res.json({ token });
  }
);

export default router;
