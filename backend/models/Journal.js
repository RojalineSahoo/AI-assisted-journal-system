import mongoose from "mongoose"

const journalSchema = new mongoose.Schema({

  userId: {
    type: String,
    required: true
  },

  ambience: {
    type: String,
    required: true
  },

  text: {
    type: String,
    required: true
  },

  emotion: String,

  keywords: [String],

  summary: String,

  createdAt: {
    type: Date,
    default: Date.now
  }

})

const Journal = mongoose.model("Journal", journalSchema)

export default Journal