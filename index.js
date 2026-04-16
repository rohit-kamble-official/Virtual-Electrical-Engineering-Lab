/**
 * VoltLab – MongoDB Models
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// ── USER MODEL ──
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 8 },
  role: { type: String, enum: ['student', 'instructor', 'admin'], default: 'student' },
  avatar: { type: String, default: '' },
  completedExperiments: [{
    experimentId: String,
    completedAt: { type: Date, default: Date.now },
    progress: { type: Number, default: 100 }
  }],
  quizScores: [{
    quizType: String,
    score: Number,
    total: Number,
    percentage: Number,
    takenAt: { type: Date, default: Date.now }
  }],
  downloads: [{
    fileTitle: String,
    downloadedAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Don't return password in JSON
userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

const User = mongoose.model('User', userSchema);

// ── EXPERIMENT PROGRESS MODEL ──
const experimentProgressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  experimentId: { type: String, required: true },
  experimentName: String,
  status: { type: String, enum: ['not_started', 'in_progress', 'completed'], default: 'in_progress' },
  simulationData: {
    lastVoltage: Number,
    lastResistance: Number,
    lastFrequency: Number,
    customNotes: String
  },
  completedAt: Date,
  updatedAt: { type: Date, default: Date.now }
});

experimentProgressSchema.index({ userId: 1, experimentId: 1 }, { unique: true });

const ExperimentProgress = mongoose.model('ExperimentProgress', experimentProgressSchema);

// ── QUIZ RESULT MODEL ──
const quizResultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  quizType: { type: String, required: true },
  score: Number,
  totalQuestions: Number,
  percentage: Number,
  timeTaken: Number, // seconds
  answers: [{ questionIndex: Number, selected: Number, correct: Number, isCorrect: Boolean }],
  takenAt: { type: Date, default: Date.now }
});

const QuizResult = mongoose.model('QuizResult', quizResultSchema);

module.exports = { User, ExperimentProgress, QuizResult };
