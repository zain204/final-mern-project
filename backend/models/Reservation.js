import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    guests: {
      type: Number,
      required: [true, "Number of guests is required"],
      min: [1, "At least 1 guest is required"],
      max: [10, "Maximum 10 guests allowed"],
    },
    date: {
      type: String,
      required: [true, "Reservation date is required"],
    },
    time: {
      type: String,
      required: [true, "Reservation time is required"],
    },
    occasion: {
      type: String,
      required: [true, "Occasion is required"],
      enum: [
        "Casual Dinner",
        "Birthday Party",
        "Family Gathering",
        "Corporate Meeting",
      ],
    },
    comments: {
      type: String,
      default: "No comments",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Reservation = mongoose.model("Reservation", reservationSchema);

export default Reservation;
