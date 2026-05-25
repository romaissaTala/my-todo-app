// models/Todo.js
import mongoose from 'mongoose';

// A "Schema" defines the shape and rules for your data
const TodoSchema = new mongoose.Schema({
  text: {
    type: String,       // must be a string
    required: true,     // cannot be empty
    trim: true,         // automatically removes extra spaces
    maxlength: 200,     // maximum 200 characters
  },
  done: {
    type: Boolean,
    default: false,     // new todos start as not done
  },
  userId: {
    type: String,       // we'll use this in Step 2 (auth)
    default: null,
  },
}, {
  timestamps: true,     // automatically adds createdAt and updatedAt fields
});

// Export the model
// "mongoose.models.Todo ||" prevents re-compiling in development
export default mongoose.models.Todo || mongoose.model('Todo', TodoSchema);