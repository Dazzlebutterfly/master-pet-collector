import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const PetSchema = new Schema({
  name:  { type: String, required: true },
  pet_no:  { type: Number, required: true },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
    },
  species: { type: String, required: true },
  gen: { type: Number, required: true },
  magnet: Boolean,
  special_feature: { type: String, enum: ["None", "Glitter", "Fuzzy", "Other"] },
  pet_pack: String,
  release_year: Number
});

const yearValidator = (release_year) => {
  return release_year == null || (release_year >= 1992 && release_year <= new Date().getFullYear());
};
PetSchema.path("release_year").validate(yearValidator, "Release year must be between 1992 and this year");

export default mongoose.model('pet', PetSchema);