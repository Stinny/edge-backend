import mongoose from 'mongoose';

const FavoriteSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    siteId: { type: mongoose.Schema.Types.ObjectId, ref: 'Site', required: true },
  },
  { timestamps: true }
);

FavoriteSchema.index({ userId: 1, siteId: 1 }, { unique: true });

const Favorite = mongoose.model('Favorite', FavoriteSchema);
export default Favorite;
