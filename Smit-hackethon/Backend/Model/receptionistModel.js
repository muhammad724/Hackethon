const receptionistSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  shiftStart: String,
  shiftEnd: String
}, { timestamps: true });

module.exports = mongoose.model("Receptionist", receptionistSchema);