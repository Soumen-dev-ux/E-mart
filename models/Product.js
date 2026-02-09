import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true },
    status: {
      type: String,
      enum: ["in-stock", "low-stock", "out-of-stock"],
      default: "in-stock",
    },
    image: { type: String },
  },
  { timestamps: true }
);

// auto status logic
productSchema.pre("save", async function () {
  if (this.stock === 0) this.status = "out-of-stock";
  else if (this.stock <= 5) this.status = "low-stock";
  else this.status = "in-stock";
});


export default mongoose.model("Product", productSchema);
