import jwt from "jsonwebtoken";

export function authenticateToken(req, res, next) {
  const bearer = req.headers.authorization?.split(" ")[1];
  const token = req.cookies?.token || bearer;
  if (!token) return res.status(401).json({ message: "Unauthorized" });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") return res.status(403).json({ message: "Forbidden" });
  next();
}
