
import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema(
  {
    topic: {
      type: String,
      required: [true, 'Topic zaroori hai'],
      trim: true,
    },
    contentType: {
      type: String,
      enum: ['blog post', 'tweet', 'YouTube Video Script', 'Instagram Caption', 'LinkedIn Post'],
      default: 'blog post',
    },
    tone: {
      type: String,
      default: 'engaging',
    },
    language: {
      type: String,
      default: 'Roman Urdu',
    },
    generatedContent: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
    }
  },
  {
    timestamps: true // Automatically createdAt aur updatedAt fields add karega
  }
);

const Content = mongoose.model('Content', contentSchema);
export default Content;