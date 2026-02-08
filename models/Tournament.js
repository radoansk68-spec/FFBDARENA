const mongoose = require('mongoose');

const tournamentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    fee: { type: Number, required: true, min: 0 },
    gameMode: { type: String, default: 'Squad' },
    startAt: Date,
    players: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Tournament', tournamentSchema);
