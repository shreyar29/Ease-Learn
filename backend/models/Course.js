const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Lesson title is required'],
      trim: true,
      maxlength: 140,
    },
    duration: {
      type: String,
      trim: true,
      default: '10 min',
    },
    content: {
      type: String,
      required: [true, 'Lesson content is required'],
    },
    videoUrl: {
      type: String,
      trim: true,
      default: '',
    },
    order: {
      type: Number,
      default: 0,
    },
    check: {
      question: { type: String, trim: true, default: '' },
      options: { type: [String], default: [] },
      correctIndex: { type: Number, default: 0, min: 0 },
      explanation: { type: String, trim: true, default: '' },
    },
  },
  { _id: true }
);

const quizQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, 'Question text is required'],
      trim: true,
    },
    options: {
      type: [String],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length >= 2 && arr.length <= 6,
        message: 'Each question must have between 2 and 6 options',
      },
      required: true,
    },
    correctIndex: {
      type: Number,
      required: true,
      min: 0,
    },
    explanation: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { _id: true }
);

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
      maxlength: 120,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    summary: {
      type: String,
      required: [true, 'Short summary is required'],
      trim: true,
      maxlength: 260,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Professional'],
      default: 'Beginner',
    },
    duration: {
      type: String,
      trim: true,
      default: '4 weeks',
    },
    instructor: {
      type: String,
      trim: true,
      default: 'Ease-Learn Faculty',
    },
    accent: {
      type: String,
      enum: ['cobalt', 'cyan', 'indigo', 'emerald', 'navy'],
      default: 'cobalt',
    },
    iconKey: {
      type: String,
      enum: [
        'code',
        'globe',
        'database',
        'terminal',
        'cpu',
        'layers',
        'chart',
        'cloud',
        'phone',
        'spark',
        'shield',
        'network',
      ],
      default: 'code',
    },
    weeks: {
      type: Number,
      default: 4,
      min: 1,
      max: 52,
    },
    skills: {
      type: [String],
      default: [],
    },
    prerequisites: {
      type: String,
      trim: true,
      default: 'None required.',
    },
    outcomes: {
      type: [String],
      default: [],
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    isArchived: {
      type: Boolean,
      default: false,
    },
    archivedAt: {
      type: Date,
      default: null,
    },
    passingScore: {
      type: Number,
      default: 70,
      min: 0,
      max: 100,
    },
    lessons: {
      type: [lessonSchema],
      default: [],
    },
    quiz: {
      type: [quizQuestionSchema],
      default: [],
    },
  },
  { timestamps: true }
);

courseSchema.methods.toLearnerObject = function toLearnerObject({ includeLessonContent = false } = {}) {
  const lessons = [...this.lessons]
    .sort((a, b) => a.order - b.order)
    .map((l) => {
      const base = {
        _id: l._id,
        title: l.title,
        duration: l.duration,
        order: l.order,
      };
      if (includeLessonContent) {
        base.content = l.content;
        base.videoUrl = l.videoUrl || '';
        if (l.check && l.check.question && Array.isArray(l.check.options) && l.check.options.length >= 2) {
          base.check = {
            question: l.check.question,
            options: l.check.options,
            correctIndex: l.check.correctIndex,
            explanation: l.check.explanation || '',
          };
        }
      }
      return base;
    });

  const quiz = this.quiz.map((q) => ({
    _id: q._id,
    question: q.question,
    options: q.options,
  }));

  return {
    _id: this._id,
    title: this.title,
    slug: this.slug,
    summary: this.summary,
    description: this.description,
    category: this.category,
    level: this.level,
    duration: this.duration,
    instructor: this.instructor,
    accent: this.accent,
    iconKey: this.iconKey || 'code',
    weeks: this.weeks || 4,
    skills: this.skills || [],
    prerequisites: this.prerequisites || 'None required.',
    outcomes: this.outcomes || [],
    isPublished: this.isPublished,
    isArchived: Boolean(this.isArchived),
    archivedAt: this.archivedAt || null,
    passingScore: this.passingScore,
    lessonCount: this.lessons.length,
    quizCount: this.quiz.length,
    lessons,
    quiz,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

module.exports = mongoose.model('Course', courseSchema);
