import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    icon: { type: String, default: '' },
    color: { type: String, default: 'bg-gray-100' },
  },
  { timestamps: true }
);

const Category = mongoose.model('Category', categorySchema);

export default Category;
