import mongoose from "mongoose";

const AddressSchema = new mongoose.Schema({
  building: String,
  street: String,
  zipcode: String,
  coord: [Number]
}, { _id: false });

const GradeSchema = new mongoose.Schema({
  date: Date,
  grade: String,
  score: Number
}, { _id: false });

const RestaurantSchema = new mongoose.Schema({
  restaurant_id: String,
  name: { type: String, required: true },
  borough: String,
  cuisine: String,
  address: AddressSchema,
  grades: [GradeSchema]
}, { collection: "restaurants" });

export default mongoose.model("Restaurant", RestaurantSchema);
