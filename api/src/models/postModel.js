const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  crimeType: {
    type: String,
    required: true,
    trim: true,
  },

  crimeLocation: {
    type: String,
    required: true,
  },

  crimeDescription: {
    type: String,
    required: true,
  },

  crimeImage: {
    type: String,
    required: false, // will be filename from multer
  },

  slug: {
    type: String,
    unique: true,
    required: true,
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Generate slug before saving
postSchema.pre('save', function(next) {
  if (!this.slug) {
    const timestamp = Date.now();
    const baseSlug = this.crimeType.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
    this.slug = `${baseSlug}-${timestamp}`;
  }
  next();
});

// Static method to generate slug for existing posts
postSchema.statics.generateSlug = function(crimeType) {
  const timestamp = Date.now();
  const baseSlug = crimeType.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
  return `${baseSlug}-${timestamp}`;
};

const Post = mongoose.model('Post', postSchema);
module.exports = Post;
