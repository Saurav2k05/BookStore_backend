import mongoose from "mongoose";


const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId,
         ref: "User",
          required: true,
          ref: "User"
        },
    book: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
        required: true,
    }],
    totalPrice: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["placed", "shipped", "delivered", "cancelled"],
      default: "placed",
    },
})

const Order = mongoose.model("Order", orderSchema);

export default Order;