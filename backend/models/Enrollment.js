const mongoose = require('mongoose');

const quizAttemptSchema = new mongoose.Schema(
  {
    score: { type: Number, required: true, min: 0, max: 100 },
    passed: { type: Boolean, required: true },
    correctCount: { type: Number, required: true, min: 0 },
    totalQuestions: { type: Number, required: true, min: 0 },
    submittedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const enrollmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    completedLessonIds: {
      type: [String],
      default: [],
    },
    lastLessonId: {
      type: String,
      default: null,
    },
    quizAttempts: {
      type: [quizAttemptSchema],
      default: [],
    },
    bestQuizScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    quizPassed: {
      type: Boolean,
      default: false,
    },
    progressPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    completedAt: {
      type: Date,
      default: null,
    },
    lastAccessedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

enrollmentSchema.index({ user: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('Enrollment', enrollmentSchema);
