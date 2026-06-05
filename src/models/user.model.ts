import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      unique: true,
      required: true,
    },
    firstName: {
      type: String,
      required: true
    },

    lastName: {
      type: String,
      required: true
    },

    emailId: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    }
  },
  { timestamps: true }
);

const User =
  mongoose.models.User ||
  mongoose.model("User", userSchema);

export default User;