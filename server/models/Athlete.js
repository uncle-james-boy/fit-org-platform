import mongoose from 'mongoose';

const athleteSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Athlete name is required'],
    trim: true,
    maxlength: 100
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: [10, 'Age must be at least 10'],
    max: [100, 'Age cannot exceed 100']
  },
  height: {
    type: String,
    trim: true
  },
  goals: {
    type: [String],
    default: []
  },
  bio: {
    type: String,
    trim: true,
    maxlength: 500
  },
  images: {
    type: [String],
    default: []
  },
  socialLinks: {
    instagram: { type: String, default: '' },
    twitter: { type: String, default: '' },
    youtube: { type: String, default: '' }
  }
}, {
  timestamps: true, // Auto-manages createdAt & updatedAt
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

//  Cloud/Performance Optimization: Index for faster searches
athleteSchema.index({ name: 1 });

export default mongoose.model('Athlete', athleteSchema);