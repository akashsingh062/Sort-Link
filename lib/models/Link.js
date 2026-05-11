import mongoose from "mongoose";

const linkSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
      index: true,        // fast lookup when checking for duplicate URLs
    },
    customSlug: {
      type: String,
      required: true,
      unique: true,       // enforced at DB level — prevents race-condition duplicates
      index: true,        // fast lookup on every redirect
    },
    clicks: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }    // adds createdAt / updatedAt automatically
);

const Link = mongoose.models.Link || mongoose.model("Link", linkSchema);

export default Link;
