import mongoose from "mongoose";
import Restaurant from "./models/Restaurant.js";

let isInitialized = false;

export async function initialize(connectionString, dbName = process.env.MONGO_DBNAME || "sample_restaurants") {
  if (isInitialized) return;
  await mongoose.connect(connectionString, { dbName });
  isInitialized = true;
}

export async function addNewRestaurant(data) {
  const doc = await Restaurant.create(data);
  return doc.toObject();
}

export async function getAllRestaurants(page, perPage, borough) {
  const skip = (page - 1) * perPage;
  const query = borough ? { borough } : {};
  const docs = await Restaurant.find(query)
    .sort({ restaurant_id: 1 })
    .skip(skip)
    .limit(perPage)
    .lean();
  return docs;
}

export async function getRestaurantById(id) {
  return Restaurant.findById(id).lean();
}

export async function updateRestaurantById(data, id) {
  return Restaurant.findByIdAndUpdate(id, data, { new: true }).lean();
}

export async function deleteRestaurantById(id) {
  await Restaurant.findByIdAndDelete(id);
}
