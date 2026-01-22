import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: false, // ✅ IMPORTANT for OAuth users
    },

    avatar: {
      type: String, // Google / Facebook profile image
    },

    provider: {
      type: String, // "local" | "google" | "facebook" | "apple"
      default: "local",
    },

    googleId: {
      type: String,
    },

    facebookId: {
      type: String,
    },

    appleId: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
