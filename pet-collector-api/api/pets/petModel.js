import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const PetSchema = new Schema({
  name:  String,
  pet_no:  Number,
  species: String,
  gen: Number,
  magnet: Boolean,
  special_feature: { type: String, enum: ["None", "Glitter", "Fuzzy", "Other"] },
  pet_pack: String,
  release_year: Number
});

export default mongoose.model('pet', PetSchema);