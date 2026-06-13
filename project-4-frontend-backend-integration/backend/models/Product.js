import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Product name is required'], trim: true },
    category: { type: String, required: true, enum: ['Fashion', 'Electronics', 'Beauty', 'Home'] },
    price: { type: Number, required: true, min: 0 },
    oldPrice: { type: Number, default: 0 },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    stock: { type: Number, default: 10, min: 0 },
    image: { type: String, required: true },
    description: { type: String, required: true },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
