import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      match: [/\S+@\S+\.\S+/, "Invalid Email"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      minLength: [8, "Weak password"],
    },
    googleId: {
      type: String,
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User",userSchema);
export default User